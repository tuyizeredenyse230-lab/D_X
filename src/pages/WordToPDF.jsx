import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import FileUploader from '../components/FileUploader'
import ProgressBar from '../components/ProgressBar'
import DownloadButton from '../components/DownloadButton'
import ToolShell from './ToolShell'
import { useFileUpload } from '../hooks/useFileUpload'
import { docxToPdf } from '../services/wordToPdfService'
import { formatFileSize } from '../utils/formatFileSize'
import { errorMessage, resolveMessage, translatedMessage } from '../i18n/errors'

export default function WordToPDF() {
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
      const converted = await docxToPdf(file, setProgress)
      setResult(converted.blob)
      setMessage(translatedMessage(converted.warnings?.length ? 'toolPages.wordToPdf.4' : 'toolPages.wordToPdf.5'))
    } catch (error) { setMessage(errorMessage(error, 'toolPages.wordToPdf.6')) }
    finally { setBusy(false) }
  }
  const reset = () => { upload.reset(); setResult(null); setProgress(0); setMessage('') }

  return (
    <ToolShell title={t('tools.wordToPdf.0')} description={t('toolPages.wordToPdf.0')} accent="#0891b2">
      <div className="work-grid">
        <div>
          <FileUploader accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document" files={upload.files} onFiles={(list) => upload.addFiles(list, (item) => item.name.toLowerCase().endsWith('.docx') && item.size <= 100 * 1024 * 1024, false)} onRemove={() => upload.reset()} />
          {file && <div className="selected-meta"><strong>{file.name}</strong><span>{formatFileSize(file.size)}</span></div>}
        </div>
        <div className="word-preview"><div>DOCX</div><p>{file ? t('toolPages.wordToPdf.1') : t('toolPages.wordToPdf.2')}</p></div>
      </div>
      {busy && <ProgressBar progress={progress} label="toolPages.wordToPdf.3" />}
      {message && <div className={result ? 'alert success' : 'alert error'}>{resolveMessage(t, message)}</div>}
      <div className="action-row">
        <button className="primary-button" type="button" disabled={!file || busy} onClick={convert}>{busy ? t('toolPages.wordToPdf.7') : t('toolPages.wordToPdf.8')}</button>
        {result && <DownloadButton blob={result} filename={`${file.name.replace(/\.docx$/i, '')}.pdf`} />}
        <button className="text-button" type="button" onClick={reset}>{t('common.reset')}</button>
      </div>
      <div className="limitation"><strong>{t('toolPages.wordToPdf.9')}</strong> {t('toolPages.wordToPdf.10')}</div>
    </ToolShell>
  )
}
