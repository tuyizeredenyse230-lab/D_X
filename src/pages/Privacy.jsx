import { ShieldCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function Privacy() {
  const { t } = useTranslation()
  return (
    <main className="tool-page info-page">
      <span className="privacy-heading-icon"><ShieldCheck size={30} /></span>
      <h1>{t('privacy.title')}</h1>
      <p>{t('privacy.description')}</p>
      <h2>{t('privacy.storageTitle')}</h2><p>{t('privacy.storage')}</p>
      <h2>{t('privacy.downloadsTitle')}</h2><p>{t('privacy.downloads')}</p>
      <h2>{t('privacy.thirdPartyTitle')}</h2><p>{t('privacy.thirdParty')}</p>
    </main>
  )
}
