import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { Download, Monitor, Smartphone, Apple, Cloud, CheckCircle, ArrowRight, Home, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function DownloadPage() {
  const { t } = useTranslation()
  useEffect(() => {
    document.title = 'Download PDF Kigali | Desktop Apps for Windows & Mac'
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', 'Download PDF Kigali desktop apps for Windows and Mac. Process PDFs offline with our desktop application.')
  }, [])

  return (
    <main className="tool-page download-page">
      <div className="breadcrumb">
        <Link to="/"><Home size={14} /> {t('toolShell.breadcrumbHome')}</Link>
        <span className="separator"><ArrowRight size={14} /></span>
        <span>Download</span>
      </div>
      <div className="tool-page-header">
        <span className="tool-page-icon" style={{ '--tool-accent': '#2563eb' }}>
          <Download size={32} />
        </span>
        <div>
          <h1>Download PDF Kigali Desktop</h1>
          <p className="lead">Process PDFs offline with our desktop application for Windows and Mac.</p>
        </div>
      </div>

      <section className="download-options">
        <div className="container">
          <h2>Choose Your Platform</h2>
          <div className="download-grid">
            <article className="download-card">
              <div className="download-icon"><Monitor size={40} /></div>
              <div>
                <h3>Windows</h3>
                <p>PDF Kigali for Windows 10 and 11</p>
              </div>
              <a href="#" className="btn primary">
                <Download size={20} /> Download for Windows
              </a>
            </article>
            <article className="download-card">
              <div className="download-icon"><Apple size={40} /></div>
              <div>
                <h3>macOS</h3>
                <p>PDF Kigali for macOS</p>
              </div>
              <a href="#" className="btn primary">
                <Download size={20} /> Download for Mac
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="download-features">
        <div className="container">
          <h2>Desktop App Features</h2>
          <div className="features-grid">
            <article className="feature-card"><Cloud size={24} /> Offline processing</article>
            <article className="feature-card"><CheckCircle size={24} /> No file size limits</article>
            <article className="feature-card"><Smartphone size={24} /> Mobile-friendly</article>
            <article className="feature-card"><ShieldCheck size={24} /> Privacy-first</article>
          </div>
        </div>
      </section>

      <section className="download-cta">
        <div className="container">
          <h2>Prefer Browser-Based Tools?</h2>
          <p>All PDF Kigali tools work directly in your browser with no installation needed.</p>
          <Link to="/" className="btn primary">Use Online Tools</Link>
        </div>
      </section>
    </main>
  )
}
