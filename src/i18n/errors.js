const errorKeys = new Map([
  ['Please select a PDF file.', 'errors.pleaseSelectPdf'],
  ['This PDF is larger than the 100 MB limit.', 'errors.pdfTooLarge'],
  ['Please choose a PDF file.', 'errors.choosePdf'],
  ['This PDF is password-protected. Use Unlock PDF first.', 'errors.passwordProtectedUnlock'],
  ['This PDF is invalid, corrupted, or could not be opened.', 'errors.pdfInvalid'],
  ['Could not inspect this PDF form. XFA or unsupported form fields may not be editable.', 'errors.formInspect'],
  ['This PDF is already password-protected. Unlock it before applying a new password.', 'errors.alreadyProtected'],
  ['This PDF is invalid or corrupted.', 'errors.pdfInvalidCorrupted'],
  ['This file is not a valid PDF.', 'errors.validPdf'],
  ['This PDF is not password-protected.', 'errors.notPasswordProtected'],
  ['This PDF uses unsupported encryption. It cannot be unlocked in this browser.', 'errors.unsupportedEncryptionUnlock'],
  ['The password is incorrect.', 'errors.incorrectPassword'],
  ['This PDF uses an unsupported encryption format or is damaged.', 'errors.damagedEncryption'],
  ['The password could not unlock this PDF.', 'errors.couldNotUnlock'],
  ['This PDF does not contain any pages.', 'errors.noPdfPages'],
  ['Could not preserve all pages while removing this PDF password.', 'errors.preservePages'],
  ['Could not render a PDF page preview.', 'errors.previewRender'],
  ['This PDF is password-protected. Please unlock it and try again.', 'errors.unlockRetry'],
  ['Choose at least one page to export.', 'errors.exportPage'],
  ['Enter one or more page numbers or ranges.', 'errors.enterRanges'],
  ['Enter at least one page range, such as 1-3; 4-6.', 'toolPages.enterRangeGroup'],
  ['Choose a non-empty PDF file.', 'translate.fileEmpty'],
  ['This PDF is larger than the 100 MB upload limit.', 'translate.fileTooLarge'],
  ['Translation is not configured. The site administrator must set GOOGLE_TRANSLATE_API_KEY on the translation server.', 'errors.translationNotConfigured'],
  ['Too many translation requests. Please wait a minute and try again.', 'errors.translationTooManyRequests'],
  ['The translation service could not translate this document.', 'errors.translationFailed'],
  ['Could not reach the translation service. Check that the translation server is running.', 'errors.translationServerOffline'],
  ['The translation provider returned an incomplete result.', 'translate.incomplete'],
  ['This PDF is password-protected. Unlock it before translating.', 'translate.passwordPdf'],
  ['No selectable text was found. This appears to be a scanned PDF; OCR is not available in this tool.', 'translate.scanOnly'],
  ['The translation service returned an incomplete result.', 'translate.incomplete'],
  ['The translation service returned an invalid result.', 'translate.invalidResult'],
  ['The translated pages do not match the source PDF.', 'translate.mismatch'],
  ['This PDF is invalid, corrupted, or could not be opened.', 'translate.badPdf'],
  ['This PDF file is empty. Choose another document.', 'translate.fileEmpty'],
  ['That file is not a PDF. Choose a PDF document to continue.', 'translate.fileNotPdf'],
  ['This PDF is larger than the 100 MB file limit.', 'translate.fileTooLarge'],
])

export function localizeError(t, error, fallbackKey = 'errors.processing') {
  const message = typeof error === 'string' ? error : error?.message
  if (!message) return t(fallbackKey)
  const rangeMatch = message.match(/^"(.+)" is not a valid page number or range\.$/)
  if (rangeMatch) return t('errors.invalidRange', { range: rangeMatch[1] })
  const boundsMatch = message.match(/^Page ranges must be between 1 and (\d+)\.$/)
  if (boundsMatch) return t('errors.pageRangeBounds', { count: boundsMatch[1] })
  return t(errorKeys.get(message) || fallbackKey)
}

export function translatedMessage(key, values) {
  return { type: 'translation', key, values }
}

export function errorMessage(error, fallbackKey = 'errors.processing') {
  return { type: 'error', error, fallbackKey }
}

export function resolveMessage(t, message) {
  if (!message) return ''
  if (typeof message === 'string') return message
  if (message.type === 'translation') return t(message.key, message.values)
  if (message.type === 'error') return localizeError(t, message.error, message.fallbackKey)
  return ''
}
