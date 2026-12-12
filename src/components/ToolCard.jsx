import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function ToolCard({ icon: Icon, title, description, to, color }) {
  const { t } = useTranslation()
  return (
    <article className="tool-card">
      <div className="tool-icon" style={{ '--tool-color': color }}><Icon size={27} /></div>
      <h3>{title}</h3>
      <p>{description}</p>
      <Link to={to}>{t('common.openTool')} <ArrowRight size={17} /></Link>
    </article>
  )
}
