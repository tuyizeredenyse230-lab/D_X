import { PDFDocument, degrees } from 'pdf-lib'
import JSZip from 'jszip'
import * as pdfjsLib from 'pdfjs-dist'
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker

export async function renderPdfThumbnails(file, onProgress, signal) {
  const task = pdfjsLib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) })
  let pdfDocument
  let destroyPromise
  const thumbnails = []
  const cancel = () => { destroyPromise = task.destroy() }
  signal?.addEventListener('abort', cancel, { once: true })

  try {
    pdfDocument = await task.promise
    if (signal?.aborted) throw new DOMException('Preview loading was cancelled.', 'AbortError')
    if (pdfDocument.numPages < 1) throw new Error('This PDF does not contain any pages.')
    for (let pageNumber = 1; pageNumber <= pdfDocument.numPages; pageNumber += 1) {
      if (signal?.aborted) throw new DOMException('Preview loading was cancelled.', 'AbortError')
      const page = await pdfDocument.getPage(pageNumber)
      const originalViewport = page.getViewport({ scale: 1 })
      const scale = Math.min(0.36, 180 / originalViewport.width, 240 / originalViewport.height)
      const viewport = page.getViewport({ scale })
      const canvas = window.document.createElement('canvas')
      canvas.width = Math.ceil(viewport.width)
      canvas.height = Math.ceil(viewport.height)
      await page.render({ canvas, viewport }).promise
      const blob = await new Promise((resolve, reject) => {
        canvas.toBlob((value) => value ? resolve(value) : reject(new Error('Could not render a PDF page preview.')), 'image/jpeg', 0.78)
      })
      thumbnails.push({ number: pageNumber, url: URL.createObjectURL(blob) })
      canvas.width = 0
      canvas.height = 0
      page.cleanup()
      onProgress?.(Math.round((pageNumber / pdfDocument.numPages) * 100))
    }
    return { pageCount: pdfDocument.numPages, thumbnails }
  } catch (error) {
    thumbnails.forEach(({ url }) => URL.revokeObjectURL(url))
    if (/password|encrypt/i.test(error.message || '')) {
      throw new Error('This PDF is password-protected. Please unlock it and try again.')
    }
    throw new Error('This PDF is invalid, corrupted, or could not be opened.')
  } finally {
    signal?.removeEventListener('abort', cancel)
    await (destroyPromise || task.destroy())
  }
}

async function loadPdf(file) {
  try {
    return await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: false, updateMetadata: false })
  } catch (error) {
    if (/encrypt|password/i.test(error.message || '')) {
      throw new Error('This PDF is password-protected. Please unlock it and try again.')
    }
    throw new Error('This PDF is invalid, corrupted, or could not be opened.')
  }
}

async function buildPdf(source, pageIndices) {
  if (!pageIndices.length) throw new Error('Choose at least one page to export.')
  const output = await PDFDocument.create()
  const pages = await output.copyPages(source, pageIndices)
  pages.forEach((page) => output.addPage(page))
  const bytes = await output.save({ useObjectStreams: true })
  return new Blob([bytes], { type: 'application/pdf' })
}

export async function createPdfGroups(file, groups, onProgress) {
  const source = await loadPdf(file)
  const results = []
  const workCount = groups.reduce((count, group) => count + group.pages.length, 0)
  let completed = 0

  for (const group of groups) {
    const blob = await buildPdf(source, group.pages.map((page) => page - 1))
    results.push({ name: group.name, blob })
    completed += group.pages.length
    onProgress?.(workCount ? Math.round((completed / workCount) * 95) : 95)
  }
  onProgress?.(100)
  return results
}

export async function rotatePdf(file, rotations, onProgress) {
  const pdf = await loadPdf(file)
  pdf.getPages().forEach((page, index) => {
    const change = rotations[index] || 0
    if (change) page.setRotation(degrees((page.getRotation().angle + change + 360) % 360))
    onProgress?.(Math.round(((index + 1) / pdf.getPageCount()) * 90))
  })
  const bytes = await pdf.save({ useObjectStreams: true })
  onProgress?.(100)
  return new Blob([bytes], { type: 'application/pdf' })
}

export async function createPdfZip(files, onProgress) {
  const zip = new JSZip()
  files.forEach(({ name, blob }) => zip.file(name, blob))
  return zip.generateAsync({ type: 'blob', compression: 'STORE' }, ({ percent }) => onProgress?.(Math.round(percent)))
}

export function parsePageRanges(value, pageCount) {
  const input = value.trim()
  if (!input) throw new Error('Enter one or more page numbers or ranges.')
  const pages = []
  const seen = new Set()

  for (const entry of input.split(',')) {
    const part = entry.trim()
    const match = part.match(/^(\d+)\s*(?:-\s*(\d+))?$/)
    if (!match) throw new Error(`"${part}" is not a valid page number or range.`)
    const first = Number(match[1])
    const last = Number(match[2] || match[1])
    if (first < 1 || last < first || last > pageCount) {
      throw new Error(`Page ranges must be between 1 and ${pageCount}.`)
    }
    for (let page = first; page <= last; page += 1) {
      if (!seen.has(page)) {
        pages.push(page)
        seen.add(page)
      }
    }
  }
  return pages
}
