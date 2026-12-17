import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { Archive, FileText, ArrowRight, ArrowLeft, Home, Clock } from 'lucide-react'
import { Link, useLocation, useParams } from 'react-router-dom'
import templates from '../data/templates.json'

const BASE_URL = 'https://pdfkigali.netlify.app'

const CATEGORY_INFO = {
  'contracts-agreements': { title: 'Contracts & Agreements', description: 'Legal contracts, leases, and agreement templates', icon: Archive },
  'invoices': { title: 'Invoices', description: 'Professional invoice and billing templates', icon: FileText },
  'business-templates': { title: 'Business Templates', description: 'Business letters, resumes, and professional documents', icon: Archive },
}

function getLangFromPath(pathname) {
  const segments = pathname.split('/').filter(Boolean)
  return segments[0] === 'templates' ? 'en' : segments[0]
}

export default function TemplateCategoryPage() {
  const { t } = useTranslation()
  const { category, sub, item } = useParams()
  const { pathname } = useLocation()
  const lang = getLangFromPath(pathname)

  const info = CATEGORY_INFO[category] || { title: category, description: '', icon: Archive }
  const Icon = info.icon

  // Filter items by category
  const allItems = Object.values(templates.items)
  const categoryItems = allItems.filter(i => i.category === category)

  // Get subcategories for this category
  const subcategories = [...new Set(categoryItems.map(i => i.subcategory))]

  // If item param exists, show individual template
  if (item) {
    const templatePath = [category, sub, item].filter(Boolean).join('/')
    const template = allItems.find(i => i.path === templatePath)

    if (!template) {
      return (
        <main className="tool-page info-page coming-soon-page">
          <div className="coming-soon-card">
            <span className="coming-soon-icon" aria-hidden="true">
              <Archive size={25} />
            </span>
            <p className="eyebrow">Template Not Found</p>
            <h1>We couldn't find this template.</h1>
            <p>The template may have moved or the address may be incorrect.</p>
            <Link className="primary-button coming-soon-home" to="/templates">
              <ArrowLeft size={16} aria-hidden="true" />
              Back to Templates
            </Link>
          </div>
        </main>
      )
    }

    useEffect(() => {
      document.title = `${template.title} | PDF Kigali Templates`
      const description = document.querySelector('meta[name="description"]')
      if (description) description.setAttribute('content', `Download ${template.title} - free PDF template from PDF Kigali.`)
    }, [template])

    return (
      <main className="tool-page template-detail-page">
        <div className="breadcrumb">
          <Link to="/"><Home size={14} /> {t('toolShell.breadcrumbHome')}</Link>
          <span className="separator"><ArrowRight size={14} /></span>
          <Link to="/templates">Templates</Link>
          <span className="separator"><ArrowRight size={14} /></span>
          <Link to={`/templates/${category}`}>{info.title}</Link>
          <span className="separator"><ArrowRight size={14} /></span>
          <Link to={`/templates/${category}/${sub}`}>{template.subcategory}</Link>
          <span className="separator"><ArrowRight size={14} /></span>
          <span>{template.title}</span>
        </div>

        <div className="tool-page-header">
          <span className="tool-page-icon" style={{ '--tool-accent': '#16a34a' }}>
            <Archive size={32} />
          </span>
          <div>
            <h1>{template.title}</h1>
            <p className="lead">Free {template.subcategory} template from PDF Kigali. Download and customize.</p>
          </div>
        </div>

        <section className="template-detail-content">
          <div className="container">
            <div className="template-detail-left">
              <h2>{template.title}</h2>
              <p>Download this free {template.subcategory} template in PDF format. Customize it with our PDF editor and use it for your needs.</p>
              <div className="template-meta">
                <span><Clock size={16} /> Instant download</span>
                <span><Archive size={16} /> PDF format</span>
                <span><Users size={16} /> Free template</span>
              </div>
              <div className="template-actions">
                <Link to={`/templates/${category}/${sub}`} className="btn secondary">
                  <ArrowLeft size={16} /> Back to {template.subcategory}
                </Link>
                <a href="#" className="btn primary">
                  <Archive size={18} /> Download PDF
                </a>
              </div>
            </div>
            <div className="template-detail-right">
              <div className="template-preview">
                <Archive size={80} style={{ opacity: 0.2 }} />
                <p>Template preview</p>
              </div>
            </div>
          </div>
        </section>

        <section className="related-templates">
          <div className="container">
            <h2>Related Templates</h2>
            <div className="related-grid">
              {categoryItems
                .filter(i => i.path !== templatePath)
                .slice(0, 4)
                .map((related) => (
                  <article key={related.path} className="related-template">
                    <h3>{related.title}</h3>
                    <p>{related.subcategory}</p>
                    <Link to={related.path} className="related-link">
                      Download <ArrowRight size={16} />
                    </Link>
                  </article>
                ))}
            </div>
          </div>
        </section>
      </main>
    )
  }

  // Category/subcategory listing page
  useEffect(() => {
    const title = sub ? `${info.title} - ${sub}` : info.title
    document.title = `${title} | PDF Kigali Templates`
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', `Browse ${info.title.toLowerCase} templates from PDF Kigali. Free PDF templates for download.`)
  }, [category, sub, info.title, info.description])

  // If sub param exists, show items in that subcategory
  if (sub) {
    const subItems = categoryItems.filter(i => i.subcategory === sub)
    return (
      <main className="tool-page template-category-page">
        <div className="breadcrumb">
          <Link to="/"><Home size={14} /> {t('toolShell.breadcrumbHome')}</Link>
          <span className="separator"><ArrowRight size={14} /></span>
          <Link to="/templates">Templates</Link>
          <span className="separator"><ArrowRight size={14} /></span>
          <Link to={`/templates/${category}`}>{info.title}</Link>
          <span className="separator"><ArrowRight size={14} /></span>
          <span>{sub}</span>
        </div>
        <div className="tool-page-header">
          <span className="tool-page-icon" style={{ '--tool-accent': '#16a34a' }}>
            <Archive size={32} />
          </span>
          <div>
            <h1>{sub}</h1>
            <p className="lead">Browse {sub} templates from PDF Kigali. Free PDF templates for download.</p>
          </div>
        </div>
        <section className="template-items">
          <div className="container">
            <h2>{sub} Templates</h2>
            <div className="templates-grid">
              {subItems.length === 0 ? (
                <p>No templates found in this subcategory.</p>
              ) : (
                subItems.map((item) => (
                  <article key={item.path} className="template-card">
                    <div className="template-info">
                      <h3>{item.title}</h3>
                      <p>{item.category} &gt; {item.subcategory}</p>
                    </div>
                    <Link to={item.path} className="template-link">
                      Download <ArrowRight size={16} />
                    </Link>
                  </article>
                ))
              )}
            </div>
          </div>
        </section>
      </main>
    )
  }

  // Category listing - show subcategories
  return (
    <main className="tool-page template-category-page">
      <div className="breadcrumb">
        <Link to="/"><Home size={14} /> {t('toolShell.breadcrumbHome')}</Link>
        <span className="separator"><ArrowRight size={14} /></span>
        <Link to="/templates">Templates</Link>
        <span className="separator"><ArrowRight size={14} /></span>
        <span>{info.title}</span>
      </div>
      <div className="tool-page-header">
        <span className="tool-page-icon" style={{ '--tool-accent': '#16a34a' }}>
          <Icon size={32} />
        </span>
        <div>
          <h1>{info.title}</h1>
          <p className="lead">{info.description}</p>
        </div>
      </div>
      <section className="subcategories">
        <div className="container">
          <h2>Browse {info.title}</h2>
          <div className="subcategory-grid">
            {subcategories.map((sub) => {
              const subItems = categoryItems.filter(i => i.subcategory === sub)
              return (
                <a key={sub} href={`/templates/${category}/${sub}`} className="subcategory-card">
                  <div className="subcategory-info">
                    <h3>{sub}</h3>
                    <span className="sub-count">{subItems.length} templates</span>
                  </div>
                  <ArrowRight size={16} />
                </a>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}
