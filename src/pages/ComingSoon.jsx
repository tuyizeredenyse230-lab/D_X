import { ArrowLeft, Clock3, FileText } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { getComingSoonItem } from '../config/megaMenus'

export default function ComingSoon() {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const entry = getComingSoonItem(pathname)

  return (
    <main className="tool-page info-page coming-soon-page">
      <div className="coming-soon-card">
        <span className="coming-soon-icon" aria-hidden="true">
          {entry ? <Clock3 size={25} /> : <FileText size={25} />}
        </span>
        <p className="eyebrow">{entry ? t('megaMenu.comingSoonLabel') : t('megaMenu.notFoundLabel')}</p>
        <h1>{entry ? t(entry.titleKey) : t('megaMenu.notFoundTitle')}</h1>
        <p>{entry?.descriptionKey ? t(entry.descriptionKey) : t(entry ? 'megaMenu.comingSoonDescription' : 'megaMenu.notFoundDescription')}</p>
        <Link className="primary-button coming-soon-home" to="/">
          <ArrowLeft size={16} aria-hidden="true" />
          {t('common.backHome')}
        </Link>
      </div>
    </main>
  )
}
