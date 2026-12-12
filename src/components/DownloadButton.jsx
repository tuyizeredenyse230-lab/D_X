import { Download } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { downloadBlob } from '../utils/downloadFile'

export default function DownloadButton({ blob, filename }) {
  const { t } = useTranslation()
  return (
    <button type="button" className="primary-button download-button" onClick={() => downloadBlob(blob, filename)} disabled={!blob}>
      <Download size={19} /> {t('common.download')}
    </button>
  )
}
