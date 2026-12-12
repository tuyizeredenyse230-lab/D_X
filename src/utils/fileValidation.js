export function validateFiles(files, acceptedTypes, maxSize = 100 * 1024 * 1024) {
  return [...files].filter((file) => {
    const mimeOk = acceptedTypes.some((type) => type === file.type || (type.endsWith('/*') && file.type.startsWith(type.slice(0, -1))))
    return mimeOk && file.size <= maxSize
  })
}

export function getFileError(file, acceptedExtensions) {
  if (!file) return 'Please select a file.'
  if (file.size > 100 * 1024 * 1024) return 'This file is larger than the 100 MB limit.'
  const name = file.name.toLowerCase()
  return acceptedExtensions.some((ext) => name.endsWith(ext)) ? '' : `Please choose a ${acceptedExtensions.join(' or ')} file.`
}
