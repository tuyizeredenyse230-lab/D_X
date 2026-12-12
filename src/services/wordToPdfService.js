import mammoth from 'mammoth'
import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'

export async function docxToPdf(file, onProgress) {
  onProgress?.(15)
  const arrayBuffer = await file.arrayBuffer()
  const result = await mammoth.convertToHtml({ arrayBuffer }, {
    styleMap: [
      "p[style-name='Title'] => h1:fresh",
      "p[style-name='Heading 1'] => h1:fresh",
      "p[style-name='Heading 2'] => h2:fresh",
      "p[style-name='Heading 3'] => h3:fresh",
    ],
  })
  onProgress?.(35)

  const container = document.createElement('div')
  container.style.cssText = 'position:absolute;left:-10000px;top:0;width:794px;padding:48px;background:white;color:#111;font-family:Arial,sans-serif;font-size:14px;line-height:1.5;'
  container.innerHTML = result.value
  document.body.appendChild(container)

  const pdf = new jsPDF({ unit: 'px', format: 'a4', compress: true })
  const canvas = await html2canvas(container, { scale: 1.5, useCORS: true, backgroundColor: '#ffffff' })
  document.body.removeChild(container)
  onProgress?.(75)

  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const imageHeight = (canvas.height * pageWidth) / canvas.width
  let heightLeft = imageHeight
  let position = 0

  const pageData = canvas.toDataURL('image/jpeg', 0.82)
  pdf.addImage(pageData, 'JPEG', 0, position, pageWidth, imageHeight)
  heightLeft -= pageHeight
  while (heightLeft > 0) {
    position = heightLeft - imageHeight
    pdf.addPage()
    pdf.addImage(pageData, 'JPEG', 0, position, pageWidth, imageHeight)
    heightLeft -= pageHeight
  }

  onProgress?.(100)
  return { blob: pdf.output('blob'), warnings: result.messages?.filter((message) => message.type === 'warning').map((message) => message.message) || [] }
}
