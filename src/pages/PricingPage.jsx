import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { Zap, Shield, FileText, Users, ArrowRight, Home, CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function PricingPage() {
  const { t } = useTranslation()
  useEffect(() => {
    document.title = 'PDF Kigali Pricing | Free PDF Tools with No Hidden Fees'
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', 'PDF Kigali offers free PDF tools with no subscriptions, no daily limits, and no hidden costs. Compare our pricing.')
  }, [])

  return (
    <main className="tool-page pricing-page">
      <div className="breadcrumb">
        <Link to="/"><Home size={14} /> {t('toolShell.breadcrumbHome')}</Link>
        <span className="separator"><ArrowRight size={14} /></span>
        <span>Pricing</span>
      </div>
      <div className="tool-page-header">
        <span className="tool-page-icon" style={{ '--tool-accent': '#16a34a' }}>
          <Zap size={32} />
        </span>
        <div>
          <h1>Simple, Transparent Pricing</h1>
          <p className="lead">PDF Kigali is completely free. No subscriptions, no daily limits, no hidden costs.</p>
        </div>
      </div>

      <section className="pricing-comparison">
        <div className="container">
          <h2>PDF Kigali vs Other PDF Tools</h2>
          <div className="comparison-table">
            <table>
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>PDF Kigali</th>
                  <th>Smallpdf</th>
                  <th>Adobe Acrobat</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Price</td><td className="highlight">Free</td><td>$12/month</td><td>$19.99/month</td></tr>
                <tr><td>Daily limits</td><td className="highlight">None</td><td>2 tasks/day</td><td>None</td></tr>
                <tr><td>Account required</td><td className="highlight">No</td><td>Yes (for Pro)</td><td>Yes</td></tr>
                <tr><td>Local processing</td><td className="highlight">Yes</td><td>No</td><td>No</td></tr>
                <tr><td>File size limit</td><td className="highlight">100MB</td><td>5MB (free)</td><td>None</td></tr>
                <tr><td>PDF to Word</td><td className="highlight">✓</td><td>✓</td><td>✓</td></tr>
                <tr><td>Merge PDF</td><td className="highlight">✓</td><td>✓</td><td>✓</td></tr>
                <tr><td>Compress PDF</td><td className="highlight">✓</td><td>✓</td><td>✓</td></tr>
                <tr><td>Sign PDF</td><td className="highlight">✓</td><td>✓</td><td>✓</td></tr>
                <tr><td>Protect PDF</td><td className="highlight">✓</td><td>✓</td><td>✓</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="pricing-features">
        <div className="container">
          <h2>What You Get for Free</h2>
          <div className="features-grid">
            <article className="feature-card"><CheckCircle size={24} /> 16+ PDF tools</article>
            <article className="feature-card"><CheckCircle size={24} /> No daily limits</article>
            <article className="feature-card"><CheckCircle size={24} /> No account required</article>
            <article className="feature-card"><CheckCircle size={24} /> Local processing</article>
            <article className="feature-card"><CheckCircle size={24} /> Files up to 100MB</article>
            <article className="feature-card"><CheckCircle size={24} /> Works offline</article>
          </div>
        </div>
      </section>

      <section className="pricing-cta">
        <div className="container">
          <h2>Start Using PDF Kigali</h2>
          <p>All tools are free. No credit card required.</p>
          <Link to="/" className="btn primary">Get Started Free</Link>
        </div>
      </section>
    </main>
  )
}
