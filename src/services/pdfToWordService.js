import * as pdfjsLib from 'pdfjs-dist'
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { Document, Packer, Paragraph, TextRun } from 'docx'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker

export async function pdfToDocx(file, onProgress) {
  const bytes = await file.arrayBuffer()
  const pdf = await pdfjsLib.getDocument({ data: bytes }).promise
  const children = []

  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber)
    const content = await page.getTextContent()
    children.push(new Paragraph({ children: [new TextRun({ text: `Page ${pageNumber}`, bold: true, size: 24 })], spacing: { after: 180 } }))
    let lastY = null
    for (const item of content.items) {
      const text = item.str?.trim()
      if (!text) continue
      const y = item.transform?.[5]
      const isNewLine = lastY !== null && Math.abs(lastY - y) > 5
      children.push(new Paragraph({
        children: [new TextRun(text)],
        spacing: isNewLine ? { after: 100 } : { after: 30 },
      }))
      lastY = y
    }
    onProgress?.(Math.round((pageNumber / pdf.numPages) * 90))
  }

  const document = new Document({
    sections: [{ properties: {}, children }],
  })
  const blob = await Packer.toBlob(document)
  onProgress?.(100)
  return blob
}
