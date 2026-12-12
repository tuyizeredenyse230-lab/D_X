import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import FileUploader from '../components/FileUploader'
import ProgressBar from '../components/ProgressBar'
import DownloadButton from '../components/DownloadButton'
import ToolShell from './ToolShell'
import { useFileUpload } from '../hooks/useFileUpload'
import { imagesToPdf } from '../services/jpgToPdfService'
import { ArrowDown, ArrowUp, X } from 'lucide-react'
import { errorMessage, resolveMessage, translatedMessage } from '../i18n/errors'

function ImageThumbnail({ file }) {
  const [url, setUrl] = useState('')
  useEffect(() => {
    const objectUrl = URL.createObjectURL(file)
    setUrl(objectUrl)
    return () => URL.revokeObjectURL(objectUrl)
  }, [file])
  return <img src={url} alt="" />
}

export default function JPGToPDF() {
  const { t } = useTranslation()
  const upload = useFileUpload()
  const [settings, setSettings] = useState({ pageSize: 'A4', orientation: 'Portrait', fit: 'Contain' })
  const [progress, setProgress] = useState(0)
  const [result, setResult] = useState(null)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')

  const convert = async () => {
    if (!upload.files.length || busy) return
    setBusy(true); setResult(null); setMessage('')
    try {
      const blob = await imagesToPdf(upload.files, settings, setProgress)
      setResult(blob); setMessage(translatedMessage('toolPages.jpgToPdf.13'))
    } catch (error) { setMessage(errorMessage(error, 'toolPages.jpgToPdf.14')) }
    finally { setBusy(false) }
  }
  const reset = () => { upload.reset(); setResult(null); setProgress(0); setMessage('') }

  return (
    <ToolShell title={t('tools.jpgToPdf.0')} description={t('toolPages.jpgToPdf.0')} accent="#ef6c45">
      <div className="work-grid">
        <div>
          <FileUploader accept=".jpg,.jpeg,image/jpeg" multiple files={[]} onFiles={(list) => upload.addFiles(list, (item) => ['image/jpeg', 'image/png'].includes(item.type) && item.size <= 100 * 1024 * 1024)} />
        </div>
        <div className="image-list">
          {upload.files.map((file, index) => (
            <div className="image-row" key={`${file.name}-${index}`}>
              <ImageThumbnail file={file} />
              <div><strong>{file.name}</strong><small>{t('toolPages.jpgToPdf.1', { number: index + 1 })}</small></div>
              <div className="row-actions">
                <button type="button" disabled={index === 0} onClick={() => upload.reorder(index, index - 1)} aria-label={t('toolPages.jpgToPdf.2')}><ArrowUp size={16} /></button>
                <button type="button" disabled={index === upload.files.length - 1} onClick={() => upload.reorder(index, index + 1)} aria-label={t('toolPages.jpgToPdf.3')}><ArrowDown size={16} /></button>
                <button type="button" onClick={() => upload.removeFile(index)} aria-label={t('toolPages.jpgToPdf.4')}><X size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="settings-panel">
        <label>{t('toolPages.jpgToPdf.5')}<select value={settings.pageSize} onChange={(event) => setSettings({ ...settings, pageSize: event.target.value })}><option value="A4">A4</option><option value="Letter">{t('common.usLetter')}</option><option value="Original">{t('common.original')}</option></select></label>
        <label>{t('toolPages.jpgToPdf.6')}<select value={settings.orientation} onChange={(event) => setSettings({ ...settings, orientation: event.target.value })}><option value="Portrait">{t('toolPages.jpgToPdf.8')}</option><option value="Landscape">{t('toolPages.jpgToPdf.9')}</option></select></label>
        <label>{t('toolPages.jpgToPdf.7')}<select value={settings.fit} onChange={(event) => setSettings({ ...settings, fit: event.target.value })}><option value="Contain">{t('toolPages.jpgToPdf.10')}</option><option value="Cover">{t('toolPages.jpgToPdf.11')}</option></select></label>
      </div>
      {busy && <ProgressBar progress={progress} label="toolPages.jpgToPdf.12" />}
      {message && <div className={result ? 'alert success' : 'alert error'}>{resolveMessage(t, message)}</div>}
      <div className="action-row">
        <button className="primary-button" type="button" disabled={!upload.files.length || busy} onClick={convert}>{busy ? t('toolPages.jpgToPdf.15') : t('toolPages.jpgToPdf.16')}</button>
        {result && <DownloadButton blob={result} filename="images.pdf" />}
        <button className="text-button" type="button" onClick={reset}>{t('toolPages.jpgToPdf.17')}</button>
      </div>
    </ToolShell>
  )
}
