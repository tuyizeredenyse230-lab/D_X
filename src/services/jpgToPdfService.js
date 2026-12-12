import { PDFDocument, PageSizes } from 'pdf-lib'

export async function imagesToPdf(files, settings, onProgress) {
  const pdf = await PDFDocument.create()
  for (let index = 0; index < files.length; index += 1) {
    const bytes = await files[index].arrayBuffer()
    const image = await pdf.embedJpg(bytes).catch(() => pdf.embedPng(bytes))
    const intrinsic = image.scale(1)
    let pageSize

    if (settings.pageSize === 'Original') {
      pageSize = [intrinsic.width, intrinsic.height]
    } else {
      pageSize = settings.pageSize === 'Letter' ? [612, 792] : PageSizes.A4
      if (settings.orientation === 'Landscape') pageSize = [pageSize[1], pageSize[0]]
    }

    const page = pdf.addPage(pageSize)
    const availableWidth = pageSize[0]
    const availableHeight = pageSize[1]
    let width = availableWidth
    let height = (intrinsic.height / intrinsic.width) * width

    if (settings.fit === 'Contain') {
      if (height > availableHeight) {
        height = availableHeight
        width = (intrinsic.width / intrinsic.height) * height
      }
    } else {
      if (width / height < availableWidth / availableHeight) width = availableWidth
      else height = availableHeight
      const scale = Math.max(availableWidth / intrinsic.width, availableHeight / intrinsic.height)
      width = intrinsic.width * scale
      height = intrinsic.height * scale
    }

    page.drawImage(image, {
      x: (pageSize[0] - width) / 2,
      y: (pageSize[1] - height) / 2,
      width,
      height,
    })
    onProgress?.(Math.round(((index + 1) / files.length) * 100))
  }
  const bytes = await pdf.save()
  return new Blob([bytes], { type: 'application/pdf' })
}
