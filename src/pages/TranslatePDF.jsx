import { useCallback, useState } from 'react'
import { ArrowRightLeft, Download, Languages, LoaderCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'
import FileUploader from '../components/FileUploader'
import PDFPreview from '../components/PDFPreview'
import ProgressBar from '../components/ProgressBar'
import ToolShell from './ToolShell'
import { useFileUpload } from '../hooks/useFileUpload'
import { createTranslatedPdf, extractPdfPages, translatePdfPages } from '../services/translatePdfService'
import { downloadBlob } from '../utils/downloadFile'
import { errorMessage, resolveMessage, translatedMessage } from '../i18n/errors'

const languages = [
  ['en', 'English'],
  ['fr', 'French'],
  ['rw', 'Kinyarwanda'],
  ['sw', 'Swahili'],
  ['es', 'Spanish'],
  ['pt', 'Portuguese'],
  ['de', 'German'],
  ['it', 'Italian'],
  ['zh-CN', 'Chinese'],
  ['ar', 'Arabic'],
  ['ja', 'Japanese'],
  ['ko', 'Korean'],
  ['hi', 'Hindi'],
  ['ru', 'Russian'],
]

const sourceLanguages = ['auto', ...languages.map(([code]) => code)]

export default function TranslatePDF() {
  const { t, i18n } = useTranslation()
  const [searchParams, setSearchParams] = useSearchParams()
  const requestedTarget = searchParams.get('target')
  const upload = useFileUpload()
  const [sourceLanguage, setSourceLanguage] = useState('auto')
  const targetLanguage = languages.some(([code]) => code === requestedTarget) ? requestedTarget : 'en'
  const [result, setResult] = useState(null)
  const [scannedPages, setScannedPages] = useState([])
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState('')
  const [message, setMessage] = useState('')
  const [detectedSource, setDetectedSource] = useState('')
  const [busy, setBusy] = useState(false)
  const file = upload.files[0]
  const sameLanguage = sourceLanguage !== 'auto' && sourceLanguage === targetLanguage

  const clearResult = useCallback(() => {
    setResult(null)
    setScannedPages([])
    setProgress(0)
    setStatus('')
    setMessage('')
    setDetectedSource('')
  }, [])

  const updateTargetLanguage = (code) => {
    const nextParams = new URLSearchParams(searchParams)
    if (code === 'en') nextParams.delete('target')
    else nextParams.set('target', code)
    setSearchParams(nextParams, { replace: true })
    clearResult()
  }

  const handleFiles = (incoming) => {
    const selected = Array.from(incoming || [])[0]
    if (!selected) return
    clearResult()
    if (!selected.name.toLowerCase().endsWith('.pdf') && selected.type !== 'application/pdf') {
      upload.setFiles([])
      upload.setError('translate.fileNotPdf')
      return
    }
    if (selected.size === 0) {
      upload.setFiles([])
      upload.setError('translate.fileEmpty')
      return
    }
    if (selected.size > 100 * 1024 * 1024) {
      upload.setFiles([])
      upload.setError('translate.fileTooLarge')
      return
    }
    upload.setFiles([selected])
    upload.setError('')
  }

  const translate = async () => {
    if (!file || busy || sameLanguage) return
    setBusy(true)
    clearResult()
    setMessage('')
    try {
      setStatus('translate.checkExtract')
      const pages = await extractPdfPages(file, setProgress)
      const pagesWithoutText = pages.flatMap((page, index) => page.text.trim() ? [] : [index + 1])
      setScannedPages(pagesWithoutText)
      if (pagesWithoutText.length === pages.length) {
        throw new Error('No selectable text was found. This appears to be a scanned PDF; OCR is not available in this tool.')
      }

      setStatus('translate.translating')
      const translation = await translatePdfPages(pages, sourceLanguage, targetLanguage, setProgress)
      setDetectedSource(translation.detectedLanguage || '')

      setStatus('translate.creating')
      const blob = await createTranslatedPdf(pages, translation.translatedPages, targetLanguage, setProgress)
      setResult(blob)
      setStatus('')
      setMessage(translatedMessage('translate.complete'))
    } catch (error) {
      setStatus('')
      setMessage(errorMessage(error, 'translate.processingError'))
    } finally {
      setBusy(false)
    }
  }

  const reset = () => {
    upload.reset()
    clearResult()
  }

  const swapLanguages = () => {
    if (sourceLanguage === 'auto') {
      setSourceLanguage(targetLanguage)
      updateTargetLanguage('en')
    } else {
      setSourceLanguage(targetLanguage)
      updateTargetLanguage(sourceLanguage)
    }
    clearResult()
  }

  const displayNames = new Intl.DisplayNames([i18n.resolvedLanguage || 'en'], { type: 'language' })
  const sourceLabel = detectedSource ? displayNames.of(detectedSource) || detectedSource : ''

  return (
    <ToolShell
      title={t('translate.title')}
      description={t('translate.description')}
      accent="#7c3aed"
      privacyDescriptionKey="translate.privacy"
    >
      <div className="work-grid">
        <div>
          <FileUploader
            accept=".pdf,application/pdf"
            files={upload.files}
            onFiles={handleFiles}
            onRemove={reset}
            disabled={busy}
            title="translate.dropPdf"
            subtitle="translate.chooseDevice"
            browseLabel="translate.choosePdf"
          />
          {upload.error && <div className="alert error" role="alert">{t(upload.error)}</div>}
        </div>
        <div className="word-preview translate-info">
          <div><Languages size={28} /></div>
          <strong>{t('translate.infoTitle')}</strong>
          <p>{t('translate.infoDescription')}</p>
        </div>
      </div>

      <div className="translate-languages">
        <label>
          {t('translate.from')}
          <select value={sourceLanguage} disabled={busy} onChange={(event) => { setSourceLanguage(event.target.value); clearResult() }}>
            {sourceLanguages.map((code) => <option value={code} key={code}>{code === 'auto' ? t('translate.autoDetect') : displayNames.of(code) || languages.find(([languageCode]) => languageCode === code)?.[1]}</option>)}
          </select>
        </label>
        <button className="translate-swap" type="button" onClick={swapLanguages} disabled={busy || sourceLanguage === 'auto'} aria-label={t('translate.swap')} title={sourceLanguage === 'auto' ? t('translate.chooseSourceToSwap') : t('translate.swap')}>
          <ArrowRightLeft size={18} />
        </button>
        <label>
          {t('translate.to')}
          <select value={targetLanguage} disabled={busy} onChange={(event) => updateTargetLanguage(event.target.value)}>
            {languages.map(([code]) => <option value={code} key={code}>{displayNames.of(code) || languages.find(([languageCode]) => languageCode === code)?.[1]}</option>)}
          </select>
        </label>
      </div>

      {sameLanguage && <div className="alert" role="status">{t('translate.differentLanguages')}</div>}
      {busy && (
        <>
          <div className="translate-progress-status"><LoaderCircle size={17} className="translate-spinner" />{t(status)}</div>
          <ProgressBar progress={progress} label="translate.progress" />
        </>
      )}
      {message && <div className={`alert ${result ? 'success' : 'error'}`} role={result ? 'status' : 'alert'}>{resolveMessage(t, message)}{result && detectedSource && sourceLanguage === 'auto' ? ` ${t('translate.detected', { language: sourceLabel })}` : ''}</div>}
      {result && scannedPages.length > 0 && (
        <div className="alert translate-alert" role="status">
          <span>{t('translate.partialScan', { pages: scannedPages.join(', ') })}</span>
        </div>
      )}
      {result && (
        <section className="translate-preview" aria-label={t('translate.previewLabel')}>
          <h2>{t('translate.previewHeading')}</h2>
          <PDFPreview file={result} title="translate.previewLabel" />
          <p className="translate-file-note">{t('translate.previewNote')}</p>
        </section>
      )}
      <div className="action-row">
        <button className="primary-button" type="button" disabled={!file || busy || sameLanguage} onClick={translate}>
          {busy ? t('translate.translating') : t('translate.title')}
        </button>
        {result && (
          <button className="primary-button download-button" type="button" onClick={() => downloadBlob(result, `${file.name.replace(/\.pdf$/i, '')}_translated.pdf`)}>
            <Download size={19} /> {t('translate.download')}
          </button>
        )}
        {file && <button className="text-button" type="button" onClick={reset} disabled={busy}>{t('translate.another')}</button>}
      </div>
      <div className="limitation"><strong>{t('translate.limitationsTitle')}</strong> {t('translate.limitations')}</div>
    </ToolShell>
  )
}
