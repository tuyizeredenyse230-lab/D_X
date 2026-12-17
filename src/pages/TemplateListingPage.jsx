import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { Archive, FileText, Newspaper, ArrowRight, Home, Users, Clock, Shield } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import templates from '../data/templates.json'

const BASE_URL = 'https://pdfkigali.netlify.app'

const CATEGORY_INFO = {
  'contracts-agreements': { title: 'Contracts & Agreements', description: 'Legal contracts, leases, and agreement templates', icon: FileText },
  'invoices': { title: 'Invoices', description: 'Professional invoice and billing templates', icon: FileText },
  'business-templates': { title: 'Business Templates', description: 'Business letters, resumes, and professional documents', icon: FileText },
}

function getLangFromPath(pathname) {
  const segments = pathname.split('/').filter(Boolean)
  return segments[0] === 'templates' ? 'en' : segments[0]
}

export default function TemplateListingPage() {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const lang = getLangFromPath(pathname)

  useEffect(() => {
    document.title = 'Free PDF Templates | Contracts, Invoices & Business Forms - PDF Kigali'
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', 'Browse free PDF templates for contracts, invoices, business letters, and more. Download and customize templates with PDF Kigali.')
  }, [])

  const categoryItems = {}
  Object.values(templates.items).forEach((item) => {
    if (!categoryItems[item.category]) categoryItems[item.category] = []
    categoryItems[item.category].push(item)
  })

  return (
    <main className="tool-page template-listing-page">
      <div className="breadcrumb">
        <Link to="/"><Home size={14} /> {t('toolShell.breadcrumbHome')}</Link>
        <span className="separator"><ArrowRight size={14} /></span>
        <span>Templates</span>
      </div>
      <div className="tool-page-header">
        <span className="tool-page-icon" style={{ '--tool-accent': '#16a34a' }}>
          <Archive size={32} />
        </span>
        <div>
          <h1>Free PDF Templates</h1>
          <p className="lead">Download and customize free PDF templates for contracts, invoices, business letters, and more. All templates are free and ready to use.</p>
        </div>
      </div>

      <section className="template-categories">
        <div className="container">
          <h2>Template Categories</h2>
          <div className="category-grid">
            {templates.categories.map((cat) => {
              const info = CATEGORY_INFO[cat] || { title: cat, description: '', icon: Archive }
              const Icon = info.icon
              const items = categoryItems[cat] || []
              return (
                <a key={cat} href={`/templates/${cat}`} className="category-card">
                  <div className="category-icon"><Icon size={28} /></div>
                  <div>
                    <h3>{info.title}</h3>
                    <p>{info.description}</p>
                    <span className="item-count">{items.length} templates</span>
                  </div>
                  <ArrowRight size={16} />
                </a>
              )
            })}
          </div>
        </div>
      </section>

      <section className="featured-templates">
        <div className="container">
          <h2>Popular Templates</h2>
          <div className="templates-grid">
            {Object.values(templates.items)
              .slice(0, 8)
              .map((item) => (
                <article key={item.path} className="template-card">
                  <div className="template-info">
                    <h3>{item.title}</h3>
                    <p>{item.category} &gt; {item.subcategory}</p>
                  </div>
                  <Link to={item.path} className="template-link">
                    Download <ArrowRight size={16} />
                  </Link>
                </article>
              ))}
          </div>
        </div>
      </section>

      <section className="template-cta">
        <div className="container">
          <h2>Need a Specific Template?</h2>
          <p>Browse our full collection of free PDF templates for every need.</p>
          <Link to="/templates/contracts-agreements" className="btn primary">View All Templates</Link>
        </div>
      </section>
    </main>
  )
}
