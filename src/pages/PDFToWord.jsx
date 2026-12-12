import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import FileUploader from '../components/FileUploader'
import PDFPreview from '../components/PDFPreview'
import ProgressBar from '../components/ProgressBar'
import DownloadButton from '../components/DownloadButton'
import ToolShell from './ToolShell'
import { useFileUpload } from '../hooks/useFileUpload'
import { pdfToDocx } from '../services/pdfToWordService'
import { formatFileSize } from '../utils/formatFileSize'
import { errorMessage, resolveMessage, translatedMessage } from '../i18n/errors'

export default function PDFToWord() {
  const { t } = useTranslation()
  const upload = useFileUpload()
  const [progress, setProgress] = useState(0)
  const [result, setResult] = useState(null)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const file = upload.files[0]

  const convert = async () => {
    if (!file || busy) return
    setBusy(true); setResult(null); setMessage('')
    try {
      const blob = await pdfToDocx(file, setProgress)
      setResult(blob)
      setMessage(translatedMessage('toolPages.pdfToWord.2'))
    } catch (error) {
      setMessage(errorMessage(error, 'toolPages.pdfToWord.3'))
    } finally { setBusy(false) }
  }

  const reset = () => { upload.reset(); setResult(null); setProgress(0); setMessage('') }
  return (
    <ToolShell title={t('tools.pdfToWord.0')} description={t('toolPages.pdfToWord.0')} accent="#2563eb">
      <div className="work-grid">
        <div>
          <FileUploader accept=".pdf,application/pdf" files={upload.files} onFiles={(list) => upload.addFiles(list, (item) => item.type === 'application/pdf' && item.size <= 100 * 1024 * 1024, false)} onRemove={() => upload.reset()} />
          {file && <div className="selected-meta"><strong>{file.name}</strong><span>{formatFileSize(file.size)}</span></div>}
          {upload.error && <div className="alert error">{t(upload.error)}</div>}
        </div>
        <div>{file && <PDFPreview file={file} />}</div>
      </div>
      {busy && <ProgressBar progress={progress} label="toolPages.pdfToWord.1" />}
      {message && <div className={result ? 'alert success' : 'alert error'}>{resolveMessage(t, message)}</div>}
      <div className="action-row">
        <button className="primary-button" type="button" disabled={!file || busy} onClick={convert}>{busy ? t('toolPages.pdfToWord.4') : t('toolPages.pdfToWord.5')}</button>
        {result && <DownloadButton blob={result} filename={`${file.name.replace(/\.pdf$/i, '')}.docx`} />}
        <button className="text-button" type="button" onClick={reset}>{t('common.reset')}</button>
      </div>
      <div className="limitation"><strong>{t('toolPages.pdfToWord.6')}</strong> {t('toolPages.pdfToWord.7')}</div>
    </ToolShell>
  )
}
