import { ChevronRight } from 'lucide-react'
import { Link as RouterLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

function MenuLink({ entry, t, card = false, onNavigate }) {
  const Icon = entry.icon
  return (
    <RouterLink
      className={card ? 'mega-menu-card' : 'mega-menu-link'}
      to={entry.to}
      onClick={onNavigate}
      style={{ '--menu-icon-color': entry.color }}
    >
      <span className="mega-menu-icon"><Icon size={card ? 19 : 16} aria-hidden="true" /></span>
      <span className="mega-menu-copy">
        <strong>{t(entry.titleKey)}</strong>
        {entry.descriptionKey && <small>{t(entry.descriptionKey)}</small>}
      </span>
      {!card && <ChevronRight className="mega-menu-chevron" size={14} aria-hidden="true" />}
    </RouterLink>
  )
}

function SoftwareLayout({ sections, onNavigate, t }) {
  const software = sections.find(({ id }) => id === 'software')
  const features = sections.find(({ id }) => id === 'features')
  return (
    <div className="software-menu-layout">
      <section className="software-menu-panel">
        <h3>{t(software.titleKey)}</h3>
        <div className="software-menu-grid">
          {software.items.map((entry) => <MenuLink key={entry.id} entry={entry} t={t} card onNavigate={onNavigate} />)}
        </div>
      </section>
      <section className="software-features-panel">
        <h3>{t(features.titleKey)}</h3>
        <div className="software-features-grid">
          {features.items.map((entry) => <MenuLink key={entry.id} entry={entry} t={t} onNavigate={onNavigate} />)}
        </div>
      </section>
    </div>
  )
}

function OnlineLayout({ sections, onNavigate }) {
  const { t } = useTranslation()
  return (
    <div className="online-menu-grid">
      {sections.map((section) => (
        <section className="online-menu-category" key={section.id}>
          <h3>{t(section.titleKey)}</h3>
          <div className="online-menu-links">
            {section.items.map((entry) => <MenuLink key={entry.id} entry={entry} t={t} onNavigate={onNavigate} />)}
          </div>
        </section>
      ))}
    </div>
  )
}

export default function MegaDropdown({ menu, open, onNavigate }) {
  const { t } = useTranslation()
  const title = t(menu.titleKey)
  return (
    <div
      className={`mega-dropdown-panel mega-dropdown-${menu.layout} mega-dropdown-${menu.id}${open ? ' open' : ''}`}
      id={`mega-dropdown-${menu.id}`}
      role="region"
      aria-label={title}
      hidden={!open}
    >
      {menu.introKey && <p className="mega-menu-intro">{t(menu.introKey)}</p>}
      {menu.layout === 'software' && <SoftwareLayout sections={menu.sections} onNavigate={onNavigate} t={t} />}
      {menu.layout === 'online' && <OnlineLayout sections={menu.sections} onNavigate={onNavigate} />}
      {menu.layout === 'cards' && (
        <div className="mega-menu-cards">
          {menu.sections.flatMap(({ items }) => items).map((entry) => (
            <MenuLink key={entry.id} entry={entry} t={t} card onNavigate={onNavigate} />
          ))}
        </div>
      )}
    </div>
  )
}
