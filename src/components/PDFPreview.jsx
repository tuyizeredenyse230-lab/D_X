import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

export default function PDFPreview({ file, title = 'advanced.pdfPreview' }) {
  const { t } = useTranslation()
  const [url, setUrl] = useState('')
  useEffect(() => {
    if (!file) { setUrl(''); return undefined }
    const objectUrl = URL.createObjectURL(file)
    setUrl(objectUrl)
    return () => URL.revokeObjectURL(objectUrl)
  }, [file])
  if (!file || !url) return null
  return (
    <div className="pdf-preview">
      <iframe src={`${url}#toolbar=0&navpanes=0`} title={t(title)} />
    </div>
  )
}
