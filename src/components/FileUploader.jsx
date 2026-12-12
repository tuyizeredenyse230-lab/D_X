import { useRef } from 'react'
import { UploadCloud, X, FileText } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { formatFileSize } from '../utils/formatFileSize'

export default function FileUploader({ accept, multiple = false, files = [], onFiles, onRemove, title = 'common.dropFiles', subtitle = 'common.clickBrowse', browseLabel = 'common.browseFiles', compact = false, disabled = false }) {
  const { t } = useTranslation()
  const inputRef = useRef(null)

  const handleDrop = (event) => {
    event.preventDefault()
    if (disabled) return
    onFiles?.(event.dataTransfer.files)
  }

  return (
    <div className={compact ? 'uploader compact' : 'uploader'}>
      <div
        className={disabled ? 'drop-zone disabled' : 'drop-zone'}
        onDragOver={(event) => { if (!disabled) event.preventDefault() }}
        onDrop={handleDrop}
        onClick={() => { if (!disabled) inputRef.current?.click() }}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled}
        onKeyDown={(event) => { if (!disabled && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); inputRef.current?.click() } }}
      >
        <input ref={inputRef} type="file" accept={accept} multiple={multiple} disabled={disabled} onChange={(event) => { onFiles?.(event.target.files); event.target.value = '' }} hidden />
        <span className="upload-icon"><UploadCloud size={30} /></span>
        <strong>{t(title)}</strong>
        <small>{t(subtitle)}</small>
        <button type="button" className="browse-button" disabled={disabled} onClick={(event) => { event.stopPropagation(); inputRef.current?.click() }}>{t(browseLabel)}</button>
        <div className="stay-private">{t('common.filesStayLocal')}</div>
      </div>
      {files.length > 0 && (
        <div className="file-list">
          {files.map((file, index) => (
            <div className="file-row" key={`${file.name}-${index}`}>
              <span className="file-type"><FileText size={20} /></span>
              <div><strong>{file.name}</strong><small>{formatFileSize(file.size)}</small></div>
              {onRemove && <button type="button" disabled={disabled} onClick={() => onRemove(index)} aria-label={t('common.removeFile', { filename: file.name })}><X size={18} /></button>}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
