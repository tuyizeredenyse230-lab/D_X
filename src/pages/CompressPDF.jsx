import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import FileUploader from '../components/FileUploader'
import ProgressBar from '../components/ProgressBar'
import DownloadButton from '../components/DownloadButton'
import ToolShell from './ToolShell'
import { useFileUpload } from '../hooks/useFileUpload'
import { compressPdf } from '../services/compressPdfService'
import { formatFileSize } from '../utils/formatFileSize'
import { errorMessage, resolveMessage, translatedMessage } from '../i18n/errors'

export default function CompressPDF() {
  const { t } = useTranslation()
  const upload = useFileUpload()
  const [level, setLevel] = useState('medium')
  const [progress, setProgress] = useState(0)
  const [result, setResult] = useState(null)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const file = upload.files[0]

  const convert = async () => {
    if (!file || busy) return
    setBusy(true); setResult(null); setMessage('')
    try {
      const blob = await compressPdf(file, level, setProgress)
      setResult(blob)
      if (blob.size < file.size) {
        const saved = file.size - blob.size
        setMessage(translatedMessage('toolPages.compressPdf.12', { size: formatFileSize(saved), percent: Math.round(saved / file.size * 100) }))
      } else setMessage(translatedMessage('toolPages.compressPdf.13', { size: formatFileSize(blob.size - file.size) }))
    } catch (error) { setMessage(errorMessage(error, 'toolPages.compressPdf.11')) }
    finally { setBusy(false) }
  }
  const reset = () => { upload.reset(); setResult(null); setProgress(0); setMessage('') }

  return (
    <ToolShell title={t('tools.compressPdf.0')} description={t('toolPages.compressPdf.0')} accent="#16a34a">
      <div className="compress-grid">
        <div>
          <FileUploader accept=".pdf,application/pdf" files={upload.files} onFiles={(list) => upload.addFiles(list, (item) => item.type === 'application/pdf' && item.size <= 100 * 1024 * 1024, false)} onRemove={() => upload.reset()} />
          {file && <div className="size-comparison"><span>{t('common.originalSize')}</span><strong>{formatFileSize(file.size)}</strong></div>}
        </div>
        <div className="settings-panel vertical">
          <h3>{t('toolPages.compressPdf.2')}</h3>
          {[['low', 2, 3], ['medium', 4, 5], ['high', 6, 7]].map(([value, titleIndex, textIndex]) => (
            <label className={level === value ? 'setting-option active' : 'setting-option'} key={value}>
              <input type="radio" name="compression" checked={level === value} onChange={() => setLevel(value)} />
              <div><strong>{t(`toolPages.compressPdf.${titleIndex}`)}</strong><small>{t(`toolPages.compressPdf.${textIndex}`)}</small></div>
            </label>
          ))}
          {result && <div className="size-comparison result"><span>{t('common.compressedSize')}</span><strong>{formatFileSize(result.size)}</strong></div>}
        </div>
      </div>
      {busy && <ProgressBar progress={progress} label="toolPages.compressPdf.8" />}
      {message && <div className={result && result.size < file?.size ? 'alert success' : 'alert'}>{resolveMessage(t, message)}</div>}
      <div className="action-row">
        <button className="primary-button" type="button" disabled={!file || busy} onClick={convert}>{busy ? t('toolPages.compressPdf.9') : t('tools.compressPdf.0')}</button>
        {result && <DownloadButton blob={result} filename={`${file.name.replace(/\.pdf$/i, '')}-compressed.pdf`} />}
        <button className="text-button" type="button" onClick={reset}>{t('common.reset')}</button>
      </div>
    </ToolShell>
  )
}
