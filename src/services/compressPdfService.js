import { PDFDocument } from 'pdf-lib'
import * as pdfjsLib from 'pdfjs-dist'
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker

export async function compressPdf(file, level, onProgress) {
  const originalBytes = await file.arrayBuffer()
  if (level === 'low') {
    const pdf = await PDFDocument.load(originalBytes)
    pdf.setProducer('Local PDF Tools')
    pdf.setCreator('Local PDF Tools')
    pdf.setCreationDate(new Date())
    pdf.setModificationDate(new Date())
    const bytes = await pdf.save({ useObjectStreams: true, addDefaultPage: false })
    onProgress?.(100)
    return new Blob([bytes], { type: 'application/pdf' })
  }

  const pdfjsDocument = await pdfjsLib.getDocument({ data: originalBytes.slice(0) }).promise
  const output = await PDFDocument.create()
  const scale = level === 'medium' ? 1.15 : 0.85
  const quality = level === 'medium' ? 0.78 : 0.58

  for (let pageNumber = 1; pageNumber <= pdfjsDocument.numPages; pageNumber += 1) {
    const page = await pdfjsDocument.getPage(pageNumber)
    const viewport = page.getViewport({ scale })
    const canvas = document.createElement('canvas')
    canvas.width = Math.ceil(viewport.width)
    canvas.height = Math.ceil(viewport.height)
    await page.render({ canvas, viewport }).promise
    const jpegBlob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality))
    const jpeg = await output.embedJpg(await jpegBlob.arrayBuffer())
    const outputPage = output.addPage([viewport.width, viewport.height])
    outputPage.drawImage(jpeg, { x: 0, y: 0, width: viewport.width, height: viewport.height })
    canvas.width = 0
    canvas.height = 0
    onProgress?.(Math.round((pageNumber / pdfjsDocument.numPages) * 100))
  }
  const bytes = await output.save({ useObjectStreams: true })
  return new Blob([bytes], { type: 'application/pdf' })
}
