import { PDFDocument, rgb, StandardFonts } from 'pdf-lib'
import { PDFDict, PDFDocument as SecurePDFDocument, PDFHexString, PDFName, PDFString } from '@cantoo/pdf-lib'
import * as pdfjsLib from 'pdfjs-dist'
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker

const MAX_FILE_SIZE = 100 * 1024 * 1024

export function validatePdfFile(file) {
  if (!file) throw new Error('Please select a PDF file.')
  if (file.size > MAX_FILE_SIZE) throw new Error('This PDF is larger than the 100 MB limit.')
  if (!file.name.toLowerCase().endsWith('.pdf') && file.type !== 'application/pdf') {
    throw new Error('Please choose a PDF file.')
  }
}

async function loadPdf(file) {
  validatePdfFile(file)
  try {
    return await PDFDocument.load(await file.arrayBuffer(), { updateMetadata: false })
  } catch (error) {
    if (/encrypt|password/i.test(error.message || '')) {
      throw new Error('This PDF is password-protected. Use Unlock PDF first.')
    }
    throw new Error('This PDF is invalid, corrupted, or could not be opened.')
  }
}

function toPdfColor(hex) {
  const value = hex.replace('#', '')
  return rgb(
    parseInt(value.slice(0, 2), 16) / 255,
    parseInt(value.slice(2, 4), 16) / 255,
    parseInt(value.slice(4, 6), 16) / 255,
  )
}

function pointsForRect(viewport, item) {
  const points = [
    viewport.convertToPdfPoint(item.x, item.y),
    viewport.convertToPdfPoint(item.x + item.width, item.y),
    viewport.convertToPdfPoint(item.x, item.y + item.height),
    viewport.convertToPdfPoint(item.x + item.width, item.y + item.height),
  ]
  const xs = points.map(([x]) => x)
  const ys = points.map(([, y]) => y)
  return {
    x: Math.min(...xs),
    y: Math.min(...ys),
    width: Math.max(...xs) - Math.min(...xs),
    height: Math.max(...ys) - Math.min(...ys),
  }
}

async function drawItems(pdf, sourceBytes, annotations, onProgress) {
  const task = pdfjsLib.getDocument({ data: sourceBytes.slice(0) })
  try {
    const document = await task.promise
    const pages = pdf.getPages()
    const font = await pdf.embedFont(StandardFonts.Helvetica)
    const imageCache = new Map()
    for (let index = 0; index < pages.length; index += 1) {
      const pageNumber = index + 1
      const pageItems = annotations.filter((item) => item.page === pageNumber)
      if (!pageItems.length) {
        onProgress?.(Math.round(((index + 1) / pages.length) * 90))
        continue
      }
      const sourcePage = await document.getPage(pageNumber)
      const viewport = sourcePage.getViewport({ scale: 1 })
      const page = pages[index]

      for (const item of pageItems) {
        const color = toPdfColor(item.color || '#2563eb')
        if (item.type === 'path') {
          for (let pointIndex = 1; pointIndex < item.points.length; pointIndex += 1) {
            const [x1, y1] = viewport.convertToPdfPoint(...item.points[pointIndex - 1])
            const [x2, y2] = viewport.convertToPdfPoint(...item.points[pointIndex])
            page.drawLine({ start: { x: x1, y: y1 }, end: { x: x2, y: y2 }, thickness: item.thickness || 2, color, opacity: item.opacity ?? 1 })
          }
          continue
        }

        const rect = pointsForRect(viewport, item)
        if (item.type === 'highlight') {
          page.drawRectangle({ ...rect, color, opacity: 0.35, borderWidth: 0 })
        } else if (item.type === 'underline' || item.type === 'strike') {
          const y = item.type === 'underline' ? rect.y : rect.y + rect.height / 2
          page.drawLine({ start: { x: rect.x, y }, end: { x: rect.x + rect.width, y }, thickness: Math.max(1, item.thickness || 2), color })
        } else if (item.type === 'rectangle') {
          page.drawRectangle({ ...rect, borderColor: color, borderWidth: Math.max(1, item.thickness || 2) })
        } else if (item.type === 'circle') {
          page.drawEllipse({ x: rect.x + rect.width / 2, y: rect.y + rect.height / 2, xScale: rect.width / 2, yScale: rect.height / 2, borderColor: color, borderWidth: Math.max(1, item.thickness || 2) })
        } else if (item.type === 'arrow') {
          const [startX, startY] = viewport.convertToPdfPoint(item.x, item.y)
          const [endX, endY] = viewport.convertToPdfPoint(item.x + item.width, item.y + item.height)
          page.drawLine({ start: { x: startX, y: startY }, end: { x: endX, y: endY }, thickness: Math.max(1, item.thickness || 2), color })
          const angle = Math.atan2(endY - startY, endX - startX)
          const headSize = 9
          for (const offset of [-Math.PI / 6, Math.PI / 6]) {
            page.drawLine({
              start: { x: endX, y: endY },
              end: { x: endX - headSize * Math.cos(angle + offset), y: endY - headSize * Math.sin(angle + offset) },
              thickness: Math.max(1, item.thickness || 2),
              color,
            })
          }
        } else if (item.type === 'text' || item.type === 'comment') {
          const [x, y] = viewport.convertToPdfPoint(item.x, item.y)
          if (item.type === 'comment') {
            page.drawRectangle({ x, y: y - 12, width: 18, height: 18, color, opacity: 0.9 })
            page.drawText('i', { x: x + 7, y: y - 8, size: 12, font, color: rgb(1, 1, 1) })
            page.drawText(item.text, { x: x + 23, y: y + 1, size: item.size || 12, font, color })
          } else {
            page.drawText(item.text, { x, y, size: item.size || 16, font, color })
          }
        } else if (item.type === 'signature') {
          let image = imageCache.get(item.data)
          if (!image) {
            const encoded = item.data.split(',')[1]
            const bytes = Uint8Array.from(atob(encoded), (character) => character.charCodeAt(0))
            image = item.data.startsWith('data:image/jpeg') ? await pdf.embedJpg(bytes) : await pdf.embedPng(bytes)
            imageCache.set(item.data, image)
          }
          page.drawImage(image, rect)
        }
      }
      sourcePage.cleanup()
      onProgress?.(Math.round(((index + 1) / pages.length) * 90))
    }
  } finally {
    await task.destroy()
  }
}

async function savePdf(pdf, onProgress) {
  const bytes = await pdf.save({ useObjectStreams: true })
  onProgress?.(100)
  return new Blob([bytes], { type: 'application/pdf' })
}

export async function exportAnnotatedPdf(file, annotations, onProgress) {
  const pdf = await loadPdf(file)
  await drawItems(pdf, new Uint8Array(await file.arrayBuffer()), annotations, onProgress)
  return savePdf(pdf, onProgress)
}

export async function inspectPdfForm(file) {
  const pdf = await loadPdf(file)
  let fields
  try {
    fields = pdf.getForm().getFields().map((field) => {
      const type = field.constructor.name
      let value = ''
      let options = []
      if (type === 'PDFTextField') value = field.getText() || ''
      else if (type === 'PDFCheckBox') value = field.isChecked()
      else if (type === 'PDFRadioGroup') {
        options = field.getOptions()
        value = field.getSelected() || ''
      } else if (type === 'PDFDropdown' || type === 'PDFOptionList') {
        options = field.getOptions()
        value = type === 'PDFDropdown' ? field.getSelected()[0] || '' : field.getSelected().join(', ')
      }
      return { name: field.getName(), type, value, options }
    })
  } catch {
    throw new Error('Could not inspect this PDF form. XFA or unsupported form fields may not be editable.')
  }
  return fields
}

export async function fillPdfForm(file, values, annotations = [], onProgress) {
  const pdf = await loadPdf(file)
  const sourceBytes = new Uint8Array(await file.arrayBuffer())
  const form = pdf.getForm()
  for (const field of form.getFields()) {
    const type = field.constructor.name
    const value = values[field.getName()]
    if (value === undefined) continue
    if (type === 'PDFTextField') field.setText(value)
    else if (type === 'PDFCheckBox') {
      if (value) field.check()
      else field.uncheck()
    }
    else if (type === 'PDFRadioGroup' && value) field.select(value)
    else if (type === 'PDFDropdown' && value) field.select(value)
    else if (type === 'PDFOptionList' && value) field.select(value.split(', ').filter(Boolean))
  }
  form.updateFieldAppearances()
  await drawItems(pdf, sourceBytes, annotations, onProgress)
  return savePdf(pdf, onProgress)
}

function randomOwnerPassword() {
  const bytes = crypto.getRandomValues(new Uint8Array(32))
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')
}

function getAttachmentName(pdf, attachment, index) {
  if (attachment.name) return attachment.name
  if ('specRef' in attachment) {
    const fileSpec = pdf.context.lookup(attachment.specRef)
    if (fileSpec instanceof PDFDict) {
      const fileName = fileSpec.lookupMaybe(PDFName.of('UF'), PDFString, PDFHexString)
        || fileSpec.lookupMaybe(PDFName.of('F'), PDFString, PDFHexString)
      if (fileName) return fileName.decodeText()
    }
  }
  return `attachment-${index + 1}`
}

export async function protectPdf(file, password, permissions, onProgress) {
  validatePdfFile(file)
  let pdf
  try {
    pdf = await SecurePDFDocument.load(await file.arrayBuffer(), { updateMetadata: false })
  } catch (error) {
    if (/encrypt|password/i.test(error.message || '')) {
      throw new Error('This PDF is already password-protected. Unlock it before applying a new password.')
    }
    throw new Error('This PDF is invalid or corrupted.')
  }
  if (pdf.isEncrypted) throw new Error('This PDF is already password-protected. Unlock it before applying a new password.')
  pdf.encrypt({
    userPassword: password,
    ownerPassword: randomOwnerPassword(),
    algorithm: 'AES-256',
    permissions: {
      printing: permissions.printing ? 'highResolution' : false,
      copying: permissions.copying,
      modifying: permissions.modifying,
      annotating: permissions.modifying,
      fillingForms: permissions.modifying,
      contentAccessibility: true,
      documentAssembly: false,
    },
  })
  onProgress?.(75)
  const bytes = await pdf.save({ useObjectStreams: true })
  onProgress?.(100)
  return new Blob([bytes], { type: 'application/pdf' })
}

export async function unlockPdf(file, password, onProgress) {
  validatePdfFile(file)
  const bytes = await file.arrayBuffer()
  if (!new TextDecoder().decode(bytes.slice(0, 5)).startsWith('%PDF-')) {
    throw new Error('This file is not a valid PDF.')
  }
  const source = new Uint8Array(bytes)
  const trailerSample = source.slice(Math.max(0, source.length - 1024 * 1024))
  if (!/\/Encrypt\b/.test(new TextDecoder('latin1').decode(trailerSample))) {
    try {
      await SecurePDFDocument.load(source, { updateMetadata: false })
    } catch {
      throw new Error('This PDF is invalid or corrupted.')
    }
    throw new Error('This PDF is not password-protected.')
  }
  let pdf
  try {
    pdf = await SecurePDFDocument.load(source, { password, updateMetadata: false })
  } catch (error) {
    if (/unsupported|unknown encryption|filter|handler/i.test(error.message || '')) {
      throw new Error('This PDF uses unsupported encryption. It cannot be unlocked in this browser.')
    }
    if (/password incorrect|invalid password|bad password/i.test(error.message || '')) {
      throw new Error('The password is incorrect.')
    }
    throw new Error('This PDF uses an unsupported encryption format or is damaged.')
  }
  if (pdf.isEncrypted) throw new Error('The password could not unlock this PDF.')
  if (!pdf.getPageCount()) throw new Error('This PDF does not contain any pages.')
  // Cantoo retains the source encryption trailer when saving this decrypted document.
  const unlockedPdf = await SecurePDFDocument.create()
  const pages = await unlockedPdf.copyPages(pdf, pdf.getPageIndices())
  pages.forEach((page) => unlockedPdf.addPage(page))
  if (unlockedPdf.getPageCount() !== pdf.getPageCount()) {
    throw new Error('Could not preserve all pages while removing this PDF password.')
  }
  for (const [index, attachment] of pdf.getAttachments().entries()) {
    await unlockedPdf.attach(attachment.data, getAttachmentName(pdf, attachment, index), {
      mimeType: attachment.mimeType,
      description: attachment.description,
      creationDate: attachment.creationDate,
      modificationDate: attachment.modificationDate,
      afRelationship: attachment.afRelationship,
    })
  }
  onProgress?.(75)
  const outputBytes = await unlockedPdf.save({ useObjectStreams: true })
  onProgress?.(100)
  return new Blob([outputBytes], { type: 'application/pdf' })
}
