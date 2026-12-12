import { PDFDocument } from 'pdf-lib'

export async function mergePdfs(files, onProgress) {
  const output = await PDFDocument.create()
  let mergedPages = 0
  for (let index = 0; index < files.length; index += 1) {
    const input = await PDFDocument.load(await files[index].arrayBuffer(), { ignoreEncryption: false })
    const pages = await output.copyPages(input, input.getPageIndices())
    pages.forEach((page) => output.addPage(page))
    mergedPages += pages.length
    onProgress?.(Math.round(((index + 1) / files.length) * 100))
  }
  const bytes = await output.save()
  return { blob: new Blob([bytes], { type: 'application/pdf' }), pageCount: mergedPages }
}
