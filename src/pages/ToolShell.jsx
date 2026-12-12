import { ChevronRight, Home } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import PrivacyNotice from '../components/PrivacyNotice'

export default function ToolShell({ title, description, children, accent, privacyDescriptionKey }) {
  const { t } = useTranslation()
  return (
    <main className="tool-page">
      <div className="breadcrumb"><Link to="/"><Home size={14} /> {t('toolShell.breadcrumbHome')}</Link><ChevronRight size={14} /><span>{title}</span></div>
      <div className="tool-page-header">
        <span className="tool-page-icon" style={{ '--tool-accent': accent }}>{title.charAt(0)}</span>
        <div><h1>{title}</h1><p>{description}</p></div>
      </div>
      <div className="tool-workspace">{children}</div>
      <PrivacyNotice description={privacyDescriptionKey} />
    </main>
  )
}
