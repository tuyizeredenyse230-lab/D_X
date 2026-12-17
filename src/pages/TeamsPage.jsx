import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { Users, Shield, Zap, FileText, ArrowRight, Home } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function TeamsPage() {
  const { t } = useTranslation()
  useEffect(() => {
    document.title = 'PDF Kigali Teams | Collaborative PDF Solutions for Business'
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', 'PDF Kigali Teams offers collaborative PDF tools for businesses. Manage documents with your team.')
  }, [])

  return (
    <main className="tool-page teams-page">
      <div className="breadcrumb">
        <Link to="/"><Home size={14} /> {t('toolShell.breadcrumbHome')}</Link>
        <span className="separator"><ArrowRight size={14} /></span>
        <span>Teams</span>
      </div>
      <div className="tool-page-header">
        <span className="tool-page-icon" style={{ '--tool-accent': '#7c3aed' }}>
          <Users size={32} />
        </span>
        <div>
          <h1>PDF Kigali for Teams</h1>
          <p className="lead">Collaborative PDF solutions for businesses and teams. Manage documents together with shared workspaces.</p>
        </div>
      </div>

      <section className="teams-features">
        <div className="container">
          <h2>Team Features</h2>
          <div className="features-grid">
            <article className="feature-card"><Users size={24} /> Shared workspaces</article>
            <article className="feature-card"><Shield size={24} /> Team permissions</article>
            <article className="feature-card"><Zap size={24} /> Fast processing</article>
            <article className="feature-card"><FileText size={24} /> All PDF tools included</article>
          </div>
        </div>
      </section>

      <section className="teams-pricing">
        <div className="container">
          <h2>Simple Pricing</h2>
          <div className="pricing-cards">
            <article className="pricing-card">
              <h3>Free</h3>
              <div className="price">$0<span>/mo</span></div>
              <p>All basic PDF tools</p>
              <Link href="#" className="btn primary">Get Started</Link>
            </article>
            <article className="pricing-card featured">
              <div className="badge">Most Popular</div>
              <h3>Team</h3>
              <div className="price">$9<span>/mo per user</span></div>
              <p>All features plus team collaboration</p>
              <Link href="#" className="btn primary">Try Free</Link>
            </article>
            <article className="pricing-card">
              <h3>Enterprise</h3>
              <div className="price">Contact us</div>
              <p>Custom solutions for large organizations</p>
              <Link href="#" className="btn secondary">Contact Sales</Link>
            </article>
          </div>
        </div>
      </section>
    </main>
  )
}
