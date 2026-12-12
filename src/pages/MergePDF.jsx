import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PDFDocument } from 'pdf-lib'
import { ArrowDown, ArrowUp, X, FileText } from 'lucide-react'
import FileUploader from '../components/FileUploader'
import ProgressBar from '../components/ProgressBar'
import DownloadButton from '../components/DownloadButton'
import ToolShell from './ToolShell'
import { useFileUpload } from '../hooks/useFileUpload'
import { mergePdfs } from '../services/mergePdfService'
import { formatFileSize } from '../utils/formatFileSize'
import { errorMessage, resolveMessage, translatedMessage } from '../i18n/errors'

export default function MergePDF() {
  const { t } = useTranslation()
  const upload = useFileUpload()
  const [counts, setCounts] = useState({})
  const [progress, setProgress] = useState(0)
  const [result, setResult] = useState(null)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    let cancelled = false
    upload.files.forEach(async (file, index) => {
      try {
        const pdf = await PDFDocument.load(await file.arrayBuffer())
        if (!cancelled) setCounts((current) => ({ ...current, [index]: pdf.getPageCount() }))
      } catch { if (!cancelled) setCounts((current) => ({ ...current, [index]: '?' })) }
    })
    return () => { cancelled = true }
  }, [upload.files])

  const convert = async () => {
    if (upload.files.length < 2 || busy) return
    setBusy(true); setResult(null); setMessage('')
    try {
      const merged = await mergePdfs(upload.files, setProgress)
      setResult(merged.blob); setMessage(translatedMessage('toolPages.mergePdf.4', { count: merged.pageCount }))
    } catch (error) { setMessage(errorMessage(error, 'toolPages.mergePdf.5')) }
    finally { setBusy(false) }
  }
  const reset = () => { upload.reset(); setCounts({}); setResult(null); setProgress(0); setMessage('') }

  return (
    <ToolShell title={t('tools.mergePdf.0')} description={t('toolPages.mergePdf.0')} accent="#7c3aed">
      <FileUploader accept=".pdf,application/pdf" multiple files={[]} onFiles={(list) => upload.addFiles(list, (item) => item.type === 'application/pdf' && item.size <= 100 * 1024 * 1024)} />
      {upload.files.length > 0 && (
        <div className="merge-list">
          {upload.files.map((file, index) => (
            <div className="merge-row" key={`${file.name}-${index}`}>
              <span className="file-type"><FileText size={20} /></span>
              <div><strong>{file.name}</strong><small>{t('toolPages.mergePdf.6', { size: formatFileSize(file.size), count: counts[index] ?? '...' })}</small></div>
              <div className="row-actions">
                <button type="button" disabled={index === 0} onClick={() => upload.reorder(index, index - 1)} aria-label={t('common.moveUp')}><ArrowUp size={16} /></button>
                <button type="button" disabled={index === upload.files.length - 1} onClick={() => upload.reorder(index, index + 1)} aria-label={t('common.moveDown')}><ArrowDown size={16} /></button>
                <button type="button" onClick={() => upload.removeFile(index)} aria-label={t('common.removeFile', { filename: file.name })}><X size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
      {busy && <ProgressBar progress={progress} label="toolPages.mergePdf.1" />}
      {message && <div className={result ? 'alert success' : 'alert error'}>{resolveMessage(t, message)}</div>}
      <div className="action-row">
        <button className="primary-button" type="button" disabled={upload.files.length < 2 || busy} onClick={convert}>{busy ? t('toolPages.mergePdf.2') : t('toolPages.mergePdf.3')}</button>
        {result && <DownloadButton blob={result} filename="merged.pdf" />}
        <button className="text-button" type="button" onClick={reset}>{t('common.reset')}</button>
      </div>
    </ToolShell>
  )
}
