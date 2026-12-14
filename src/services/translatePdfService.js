import * as pdfjsLib from 'pdfjs-dist'
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { jsPDF } from 'jspdf'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker

const MAX_FILE_SIZE = 100 * 1024 * 1024
const MAX_TRANSLATION_CHARS = 3500
const TARGET_BATCH_SIZE = 5
const RTL_LANGUAGES = new Set(['ar', 'he', 'fa', 'ur'])

const FREE_TRANSLATION_APIS = [
  {
    name: 'MyMemory',
    url: 'https://api.mymemory.translated.net/get',
    transformParams: (text, source, target) => ({
      q: text,
      langpair: `${source || 'auto'}|${target}`,
    }),
    parseResponse: (data) => data.responseData?.translatedText || '',
  },
  {
    name: 'LibreTranslate',
    url: 'https://libretranslate.de/translate',
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    transformParams: (text, source, target) => ({
      q: text,
      source: source || 'auto',
      target,
      format: 'text',
    }),
    parseResponse: (data) => data.translatedText || '',
  },
]

function extractPageLines(items) {
  const textItems = items
    .filter((item) => typeof item.str === 'string' && item.str.trim())
    .map((item) => ({
      text: item.str,
      x: item.transform?.[4] || 0,
      y: item.transform?.[5] || 0,
      width: item.width || 0,
      height: item.height || 10,
      hasEOL: item.hasEOL,
    }))
    .sort((a, b) => Math.abs(b.y - a.y) > 2 ? b.y - a.y : a.x - b.x)

  const lines = []
  let line = ''
  let lineY = null
  let lastItem = null

  const finishLine = () => {
    if (line.trim()) lines.push(line.trim())
    line = ''
    lastItem = null
    lineY = null
  }

  for (const item of textItems) {
    if (lineY !== null && Math.abs(item.y - lineY) > Math.max(2, item.height * 0.3)) finishLine()
    if (line && lastItem && item.x - (lastItem.x + lastItem.width) > item.height * 0.18 && !/\s$/.test(line)) line += ' '
    line += item.text
    lineY = item.y
    lastItem = { ...item, width: item.width || 0 }
    if (item.hasEOL) finishLine()
  }
  finishLine()
  return lines
}

export async function extractPdfPages(file, onProgress) {
  if (!file || file.size === 0) throw new Error('Choose a non-empty PDF file.')
  if (file.size > MAX_FILE_SIZE) throw new Error('This PDF is larger than the 100 MB upload limit.')

  let task
  try {
    task = pdfjsLib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) })
    const pdf = await task.promise
    if (pdf.numPages < 1) throw new Error('This PDF does not contain any pages.')
    const pages = []

    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
      const page = await pdf.getPage(pageNumber)
      const [content, viewport] = await Promise.all([page.getTextContent(), Promise.resolve(page.getViewport({ scale: 1 }))])
      pages.push({
        width: viewport.width,
        height: viewport.height,
        text: extractPageLines(content.items).join('\n'),
      })
      page.cleanup()
      onProgress?.(Math.round((pageNumber / pdf.numPages) * 20))
    }

    return pages
  } catch (error) {
    if (/password|encrypt/i.test(error.message || '')) {
      throw new Error('This PDF is password-protected. Unlock it before translating.')
    }
    if (error.message?.startsWith('This PDF')) throw error
    throw new Error('This PDF is invalid, corrupted, or could not be opened.')
  } finally {
    await task?.destroy()
  }
}

function splitLongText(text, maxLength) {
  const parts = []
  let remaining = text
  while (remaining.length > maxLength) {
    let breakAt = remaining.lastIndexOf(' ', maxLength)
    if (breakAt < maxLength * 0.55) breakAt = maxLength
    parts.push(remaining.slice(0, breakAt))
    remaining = remaining.slice(breakAt).trimStart()
  }
  if (remaining) parts.push(remaining)
  return parts
}

function makeChunks(pages) {
  const chunks = []
  pages.forEach((page, pageIndex) => {
    let current = ''
    for (const line of page.text.split('\n')) {
      const parts = splitLongText(line, MAX_TRANSLATION_CHARS)
      for (const part of parts) {
        const next = current ? `${current}\n${part}` : part
        if (next.length > MAX_TRANSLATION_CHARS) {
          chunks.push({ pageIndex, text: current })
          current = part
        } else {
          current = next
        }
      }
    }
    if (current) chunks.push({ pageIndex, text: current })
  })
  return chunks
}

async function translateWithApi(api, texts, sourceLanguage, targetLanguage) {
  const promises = texts.map(async (text) => {
    const params = api.transformParams(text, sourceLanguage, targetLanguage)
    const url = new URL(api.url)
    if (api.method !== 'POST') {
      Object.entries(params).forEach(([key, value]) => url.searchParams.append(key, value))
    }

    const options = {
      method: api.method || 'GET',
      headers: api.headers || {},
    }
    if (api.method === 'POST') {
      options.body = JSON.stringify(params)
    }

    const response = await fetch(url.toString(), options)
    const data = await response.json()
    return api.parseResponse(data)
  })

  return Promise.all(promises)
}

export async function translatePdfPages(pages, sourceLanguage, targetLanguage, onProgress) {
  const chunks = makeChunks(pages)
  if (!chunks.length) {
    throw new Error('No selectable text was found. This appears to be a scanned PDF; OCR is not available in this tool.')
  }

  const translatedPages = pages.map(() => [])
  let detectedLanguage = sourceLanguage === 'auto' ? undefined : sourceLanguage

  for (let start = 0; start < chunks.length; start += TARGET_BATCH_SIZE) {
    const batch = chunks.slice(start, start + TARGET_BATCH_SIZE)
    const texts = batch.map(({ text }) => text)

    let translations = []
    let lastError = null

    for (const api of FREE_TRANSLATION_APIS) {
      try {
        translations = await translateWithApi(api, texts, detectedLanguage || 'auto', targetLanguage)
        if (translations.every(t => t && t.trim())) {
          break
        }
      } catch (error) {
        lastError = error
        continue
      }
    }

    if (!translations.length || !translations.every(t => t && t.trim())) {
      if (lastError) throw lastError
      throw new Error('All translation services failed. Please try again later.')
    }

    translations.forEach((translation, index) => {
      translatedPages[batch[index].pageIndex].push(translation)
    })
    onProgress?.(20 + Math.round(((start + batch.length) / chunks.length) * 65))
  }

  return { translatedPages: translatedPages.map((parts) => parts.join('\n')), detectedLanguage }
}

function wrapText(context, text, maxWidth) {
  const words = text.split(/(\s+)/).filter(Boolean)
  const lines = []
  let line = ''

  const pushLongWord = (word) => {
    let segment = ''
    for (const character of Array.from(word)) {
      if (segment && context.measureText(segment + character).width > maxWidth) {
        lines.push(segment)
        segment = character
      } else {
        segment += character
      }
    }
    line = segment
  }

  for (const word of words) {
    if (context.measureText(line + word).width <= maxWidth) {
      line += word
    } else if (line.trim()) {
      lines.push(line.trimEnd())
      line = ''
      if (context.measureText(word).width > maxWidth) pushLongWord(word)
      else line = word.trimStart()
    } else if (context.measureText(word).width > maxWidth) {
      pushLongWord(word)
    } else {
      line = word.trimStart()
    }
  }
  if (line.trim()) lines.push(line.trimEnd())
  return lines
}

function drawTranslatedPage(page, text, pageNumber, pageCount, targetLanguage) {
  const margin = Math.min(54, Math.max(30, page.width * 0.08))
  const lineHeight = 17
  const contentWidth = page.width - margin * 2
  const isRtl = RTL_LANGUAGES.has(targetLanguage)
  const scale = Math.min(2, 2800 / Math.max(page.width, page.height))
  const images = []
  let canvas
  let context
  let y
  let continuation = 0

  const startPage = () => {
    canvas = document.createElement('canvas')
    canvas.width = Math.ceil(page.width * scale)
    canvas.height = Math.ceil(page.height * scale)
    context = canvas.getContext('2d')
    context.setTransform(scale, 0, 0, scale, 0, 0)
    context.fillStyle = '#ffffff'
    context.fillRect(0, 0, page.width, page.height)
    context.fillStyle = '#6b7280'
    context.font = '10px Arial, "Noto Sans", sans-serif'
    context.direction = 'ltr'
    context.textAlign = 'left'
    context.fillText(`Translated document · Source page ${pageNumber}${continuation ? ' (continued)' : ''}`, margin, margin)
    context.strokeStyle = '#e5e7eb'
    context.beginPath()
    context.moveTo(margin, margin + 8)
    context.lineTo(page.width - margin, margin + 8)
    context.stroke()
    context.fillStyle = '#1f2937'
    context.font = '12px Arial, "Noto Sans", sans-serif'
    context.direction = isRtl ? 'rtl' : 'ltr'
    context.textAlign = isRtl ? 'right' : 'left'
    y = margin + 30
  }

  const savePage = () => {
    context.fillStyle = '#9ca3af'
    context.font = '9px Arial, "Noto Sans", sans-serif'
    context.direction = 'ltr'
    context.textAlign = 'center'
    context.fillText(`Page ${pageNumber}${pageCount > 1 ? ` · ${pageCount} source pages` : ''}`, page.width / 2, page.height - margin / 2)
    images.push(canvas.toDataURL('image/png'))
  }

  startPage()
  for (const paragraph of text.split(/\n/)) {
    const lines = paragraph.trim() ? wrapText(context, paragraph.trim(), contentWidth) : ['']
    if (!paragraph.trim()) y += 8
    for (const line of lines) {
      if (y + lineHeight > page.height - margin) {
        savePage()
        continuation += 1
        startPage()
      }
      context.fillStyle = '#1f2937'
      context.fillText(line, isRtl ? page.width - margin : margin, y)
      y += lineHeight
    }
    y += 4
  }
  savePage()
  return images
}

export async function createTranslatedPdf(pages, translatedPages, targetLanguage, onProgress) {
  if (!pages.length || pages.length !== translatedPages.length) throw new Error('The translated pages do not match the source PDF.')
  let output

  for (let index = 0; index < pages.length; index += 1) {
    const page = pages[index]
    const content = translatedPages[index] || 'No selectable text could be extracted from this scanned page. OCR is not available, so this page was not translated.'
    const pageImages = drawTranslatedPage(page, content, index + 1, pages.length, targetLanguage)

    pageImages.forEach((image, imageIndex) => {
      if (!output) output = new jsPDF({ orientation: page.width > page.height ? 'landscape' : 'portrait', unit: 'px', format: [page.width, page.height], compress: true })
      else output.addPage([page.width, page.height], page.width > page.height ? 'landscape' : 'portrait')
      output.addImage(image, 'PNG', 0, 0, page.width, page.height, undefined, 'FAST')
      if (imageIndex === pageImages.length - 1) onProgress?.(85 + Math.round(((index + 1) / pages.length) * 15))
    })
  }

  return new Blob([output.output('arraybuffer')], { type: 'application/pdf' })
}