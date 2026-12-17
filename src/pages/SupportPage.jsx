import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { CircleHelp, Mail, FileText, Shield, ArrowRight, Home } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function SupportPage() {
  const { t } = useTranslation()
  useEffect(() => {
    document.title = 'Support | Help Center - PDF Kigali'
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', 'Get help with PDF Kigali. Contact support, read FAQs, and find troubleshooting guides.')
  }, [])

  return (
    <main className="tool-page support-page">
      <div className="breadcrumb">
        <Link to="/"><Home size={14} /> {t('toolShell.breadcrumbHome')}</Link>
        <span className="separator"><ArrowRight size={14} /></span>
        <span>Support</span>
      </div>
      <div className="tool-page-header">
        <span className="tool-page-icon" style={{ '--tool-accent': '#ef6c45' }}>
          <CircleHelp size={32} />
        </span>
        <div>
          <h1>PDF Kigali Support</h1>
          <p className="lead">Get help with PDF Kigali. Find answers, troubleshooting guides, and contact options.</p>
        </div>
      </div>

      <section className="support-options">
        <div className="container">
          <h2>How Can We Help?</h2>
          <div className="support-grid">
            <article className="support-card">
              <FileText size={32} />
              <h3>Help Center</h3>
              <p>Browse articles and guides for using PDF Kigali tools.</p>
              <Link to="/faq" className="btn secondary">Visit Help Center</Link>
            </article>
            <article className="support-card">
              <Mail size={32} />
              <h3>Contact Support</h3>
              <p>Send us a message and our team will respond as soon as possible.</p>
              <a href="mailto:support@pdfkigali.netlify.app" className="btn primary">Email Support</a>
            </article>
            <article className="support-card">
              <Shield size={32} />
              <h3>Privacy & Security</h3>
              <p>Learn about how we protect your documents and data.</p>
              <Link to="/privacy" className="btn secondary">Read Privacy Policy</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="support-contact">
        <div className="container">
          <h2>Contact Us</h2>
          <p>Have a question or need help? Reach out to our support team.</p>
          <div className="contact-info">
            <span><Mail size={20} /> support@pdfkigali.netlify.app</span>
            <span><FileText size={20} /> Help Center: /faq</span>
          </div>
        </div>
      </section>
    </main>
  )
}
