import { useTranslation } from 'react-i18next'
import { Check, X, ArrowRight, Shield, Zap, User, Globe, Lock } from 'lucide-react'
import { useEffect } from 'react'

const comparisons = {
  'pdf-gear': {
    competitor: 'PDF Gear',
    competitorUrl: 'https://pdfgear.com',
    tagline: 'Desktop-first PDF editor with AI features',
    pricing: 'Free (desktop), $69.99/year (pro)',
    features: [
      { name: 'Free forever', pdfKigali: true, competitor: true },
      { name: 'No installation required', pdfKigali: true, competitor: false },
      { name: 'Works in browser', pdfKigali: true, competitor: false },
      { name: 'Cross-platform (Win/Mac/Linux)', pdfKigali: true, competitor: true },
      { name: 'Local file processing', pdfKigali: true, competitor: true },
      { name: 'PDF to Word', pdfKigali: true, competitor: true },
      { name: 'Word to PDF', pdfKigali: true, competitor: true },
      { name: 'Merge PDF', pdfKigali: true, competitor: true },
      { name: 'Split PDF', pdfKigali: true, competitor: true },
      { name: 'Compress PDF', pdfKigali: true, competitor: true },
      { name: 'Rotate/Delete pages', pdfKigali: true, competitor: true },
      { name: 'Annotate PDF', pdfKigali: true, competitor: true },
      { name: 'Fill forms', pdfKigali: true, competitor: true },
      { name: 'Sign PDF', pdfKigali: true, competitor: true },
      { name: 'Protect/Unlock PDF', pdfKigali: true, competitor: true },
      { name: 'Translate PDF', pdfKigali: true, competitor: true },
      { name: 'OCR', pdfKigali: false, competitor: true },
      { name: 'AI Chat with PDF', pdfKigali: false, competitor: true },
      { name: 'Batch processing', pdfKigali: false, competitor: true },
      { name: 'No account required', pdfKigali: true, competitor: true },
      { name: 'Privacy-first (local)', pdfKigali: true, competitor: true },
      { name: 'Mobile friendly', pdfKigali: true, competitor: false },
    ],
  },
  'smallpdf': {
    competitor: 'Smallpdf',
    competitorUrl: 'https://smallpdf.com',
    tagline: 'Popular online PDF platform with freemium model',
    pricing: 'Free tier (2 tasks/day), $12/month (Pro)',
    features: [
      { name: 'Free forever (no daily limits)', pdfKigali: true, competitor: false },
      { name: 'No installation required', pdfKigali: true, competitor: true },
      { name: 'Works in browser', pdfKigali: true, competitor: true },
      { name: 'Cross-platform', pdfKigali: true, competitor: true },
      { name: 'Local file processing', pdfKigali: true, competitor: false },
      { name: 'PDF to Word', pdfKigali: true, competitor: true },
      { name: 'Word to PDF', pdfKigali: true, competitor: true },
      { name: 'Merge PDF', pdfKigali: true, competitor: true },
      { name: 'Split PDF', pdfKigali: true, competitor: true },
      { name: 'Compress PDF', pdfKigali: true, competitor: true },
      { name: 'Rotate/Delete pages', pdfKigali: true, competitor: true },
      { name: 'Annotate PDF', pdfKigali: true, competitor: true },
      { name: 'Fill forms', pdfKigali: true, competitor: true },
      { name: 'Sign PDF', pdfKigali: true, competitor: true },
      { name: 'Protect/Unlock PDF', pdfKigali: true, competitor: true },
      { name: 'Translate PDF', pdfKigali: true, competitor: true },
      { name: 'OCR', pdfKigali: false, competitor: true },
      { name: 'No account required', pdfKigali: true, competitor: false },
      { name: 'Privacy-first (local)', pdfKigali: true, competitor: false },
      { name: 'No daily task limits', pdfKigali: true, competitor: false },
      { name: 'Mobile friendly', pdfKigali: true, competitor: true },
    ],
  },
  'ilovepdf': {
    competitor: 'iLovePDF',
    competitorUrl: 'https://ilovepdf.com',
    tagline: 'Web-based PDF tools with free tier limits',
    pricing: 'Free tier (limited), $6/month (Premium)',
    features: [
      { name: 'Free forever (no daily limits)', pdfKigali: true, competitor: false },
      { name: 'No installation required', pdfKigali: true, competitor: true },
      { name: 'Works in browser', pdfKigali: true, competitor: true },
      { name: 'Cross-platform', pdfKigali: true, competitor: true },
      { name: 'Local file processing', pdfKigali: true, competitor: false },
      { name: 'PDF to Word', pdfKigali: true, competitor: true },
      { name: 'Word to PDF', pdfKigali: true, competitor: true },
      { name: 'Merge PDF', pdfKigali: true, competitor: true },
      { name: 'Split PDF', pdfKigali: true, competitor: true },
      { name: 'Compress PDF', pdfKigali: true, competitor: true },
      { name: 'Rotate/Delete pages', pdfKigali: true, competitor: true },
      { name: 'Annotate PDF', pdfKigali: true, competitor: true },
      { name: 'Fill forms', pdfKigali: true, competitor: false },
      { name: 'Sign PDF', pdfKigali: true, competitor: true },
      { name: 'Protect/Unlock PDF', pdfKigali: true, competitor: true },
      { name: 'Translate PDF', pdfKigali: true, competitor: false },
      { name: 'OCR', pdfKigali: false, competitor: true },
      { name: 'No account required', pdfKigali: true, competitor: false },
      { name: 'Privacy-first (local)', pdfKigali: true, competitor: false },
      { name: 'No daily task limits', pdfKigali: true, competitor: false },
      { name: 'Mobile friendly', pdfKigali: true, competitor: true },
    ],
  },
  'adobe-acrobat': {
    competitor: 'Adobe Acrobat',
    competitorUrl: 'https://acrobat.adobe.com',
    tagline: 'Industry standard PDF solution (paid)',
    pricing: 'Free Reader, $19.99/month (Pro)',
    features: [
      { name: 'Free forever', pdfKigali: true, competitor: false },
      { name: 'No installation required', pdfKigali: true, competitor: false },
      { name: 'Works in browser', pdfKigali: true, competitor: true },
      { name: 'Cross-platform', pdfKigali: true, competitor: true },
      { name: 'Local file processing', pdfKigali: true, competitor: false },
      { name: 'PDF to Word', pdfKigali: true, competitor: true },
      { name: 'Word to PDF', pdfKigali: true, competitor: true },
      { name: 'Merge PDF', pdfKigali: true, competitor: true },
      { name: 'Split PDF', pdfKigali: true, competitor: true },
      { name: 'Compress PDF', pdfKigali: true, competitor: true },
      { name: 'Rotate/Delete pages', pdfKigali: true, competitor: true },
      { name: 'Annotate PDF', pdfKigali: true, competitor: true },
      { name: 'Fill forms', pdfKigali: true, competitor: true },
      { name: 'Sign PDF', pdfKigali: true, competitor: true },
      { name: 'Protect/Unlock PDF', pdfKigali: true, competitor: true },
      { name: 'Translate PDF', pdfKigali: true, competitor: false },
      { name: 'OCR', pdfKigali: false, competitor: true },
      { name: 'Advanced editing', pdfKigali: false, competitor: true },
      { name: 'No account required', pdfKigali: true, competitor: false },
      { name: 'Privacy-first (local)', pdfKigali: true, competitor: false },
      { name: 'Mobile friendly', pdfKigali: true, competitor: true },
    ],
  },
  'pdf24': {
    competitor: 'PDF24 Tools',
    competitorUrl: 'https://tools.pdf24.org',
    tagline: 'Free online and offline PDF tools',
    pricing: 'Free',
    features: [
      { name: 'Free forever', pdfKigali: true, competitor: true },
      { name: 'No installation required', pdfKigali: true, competitor: true },
      { name: 'Works in browser', pdfKigali: true, competitor: true },
      { name: 'Cross-platform', pdfKigali: true, competitor: true },
      { name: 'Local file processing', pdfKigali: true, competitor: true },
      { name: 'PDF to Word', pdfKigali: true, competitor: true },
      { name: 'Word to PDF', pdfKigali: true, competitor: true },
      { name: 'Merge PDF', pdfKigali: true, competitor: true },
      { name: 'Split PDF', pdfKigali: true, competitor: true },
      { name: 'Compress PDF', pdfKigali: true, competitor: true },
      { name: 'Rotate/Delete pages', pdfKigali: true, competitor: true },
      { name: 'Annotate PDF', pdfKigali: true, competitor: true },
      { name: 'Fill forms', pdfKigali: true, competitor: true },
      { name: 'Sign PDF', pdfKigali: true, competitor: true },
      { name: 'Protect/Unlock PDF', pdfKigali: true, competitor: true },
      { name: 'Translate PDF', pdfKigali: true, competitor: false },
      { name: 'OCR', pdfKigali: false, competitor: true },
      { name: 'No account required', pdfKigali: true, competitor: true },
      { name: 'Privacy-first (local)', pdfKigali: true, competitor: true },
      { name: 'Modern UI/UX', pdfKigali: true, competitor: false },
      { name: 'Mobile friendly', pdfKigali: true, competitor: true },
    ],
  },
}

export default function ComparePage({ competitorId }) {
  const { t } = useTranslation()
  const comparison = comparisons[competitorId] || comparisons['pdf-gear']
  const competitorName = comparison.competitor

  useEffect(() => {
    document.title = `PDF Kigali vs ${competitorName} | Free PDF Tools Comparison`
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', `Compare PDF Kigali vs ${competitorName}. See features, pricing, and why PDF Kigali is the best free alternative for PDF editing, conversion, and management.`)
  }, [competitorName])

  const pdfKigaliWins = comparison.features.filter(f => f.pdfKigali && !f.competitor).length
  const competitorWins = comparison.features.filter(f => !f.pdfKigali && f.competitor).length
  const ties = comparison.features.filter(f => f.pdfKigali && f.competitor).length

  return (
    <main className="compare-page">
      <section className="compare-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">{t('common.homeBreadcrumb')}</a>
            <span>/</span>
            <a href="/compare">{t('compare.title')}</a>
            <span>/</span>
            <span>PDF Kigali vs {competitorName}</span>
          </nav>
          <h1>PDF Kigali vs {competitorName}</h1>
          <p className="tagline">{comparison.tagline}</p>
          <div className="compare-summary">
            <div className="summary-card winner">
              <h3>PDF Kigali</h3>
              <div className="score">{pdfKigaliWins + ties} / {comparison.features.length}</div>
              <p>{pdfKigaliWins} unique advantages</p>
            </div>
            <div className="summary-card">
              <h3>{competitorName}</h3>
              <div className="score">{competitorWins + ties} / {comparison.features.length}</div>
              <p>{competitorWins} unique advantages</p>
            </div>
          </div>
        </div>
      </section>

      <section className="compare-table-section">
        <div className="container">
          <h2>Feature Comparison</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>
                    <span className="tool-badge pdfkigali">PDF Kigali</span>
                  </th>
                  <th>
                    <span className="tool-badge competitor">{competitorName}</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.features.map((feature, index) => (
                  <tr key={index}>
                    <td>{feature.name}</td>
                    <td className="center">
                      {feature.pdfKigali ? (
                        <Check className="check yes" aria-label="Yes" />
                      ) : (
                        <X className="check no" aria-label="No" />
                      )}
                    </td>
                    <td className="center">
                      {feature.competitor ? (
                        <Check className="check yes" aria-label="Yes" />
                      ) : (
                        <X className="check no" aria-label="No" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="compare-highlights">
        <div className="container">
          <h2>Why Choose PDF Kigali?</h2>
          <div className="highlights-grid">
            <article className="highlight-card">
              <div className="icon-wrapper"><Shield size={28} /></div>
              <h3>Privacy First</h3>
              <p>All processing happens locally in your browser. Your files never leave your device.</p>
            </article>
            <article className="highlight-card">
              <div className="icon-wrapper"><Zap size={28} /></div>
              <h3>No Limits</h3>
              <p>No daily task limits, no file size restrictions (up to 100MB), no account required.</p>
            </article>
            <article className="highlight-card">
              <div className="icon-wrapper"><Globe size={28} /></div>
              <h3>Works Everywhere</h3>
              <p>Runs in any modern browser on Windows, Mac, Linux, iOS, and Android.</p>
            </article>
            <article className="highlight-card">
              <div className="icon-wrapper"><Lock size={28} /></div>
              <h3>Completely Free</h3>
              <p>All 16+ tools are free forever. No freemium, no subscriptions, no hidden costs.</p>
            </article>
            <article className="highlight-card">
              <div className="icon-wrapper"><User size={28} /></div>
              <h3>No Account Needed</h3>
              <p>Start working immediately. No sign-up, no email, no tracking.</p>
            </article>
            <article className="highlight-card">
              <div className="icon-wrapper"><ArrowRight size={28} /></div>
              <h3>Instant Access</h3>
              <p>No installation, no updates. Open the website and start processing PDFs instantly.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="compare-cta">
        <div className="container">
          <h2>Ready to try PDF Kigali?</h2>
          <p>Experience the difference with free, private, browser-based PDF tools.</p>
          <div className="cta-buttons">
            <a href="/pdf-to-word" className="btn primary">Try PDF to Word</a>
            <a href="/compress-pdf" className="btn secondary">Compress a PDF</a>
            <a href="/merge-pdf" className="btn secondary">Merge PDFs</a>
          </div>
        </div>
      </section>
    </main>
  )
}