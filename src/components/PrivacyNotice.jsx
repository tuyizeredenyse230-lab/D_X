import { ShieldCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function PrivacyNotice({ description = 'common.privateDescription' }) {
  const { t } = useTranslation()
  return (
    <div className="privacy-notice"><ShieldCheck size={18} /><div><strong>{t('common.privateTitle')}</strong><span> {t(description)}</span></div></div>
  )
}
