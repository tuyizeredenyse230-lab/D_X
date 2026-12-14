import { useTranslation } from 'react-i18next'
import { Shield, Zap, Globe, User, Lock, CheckCircle, ArrowRight, Monitor, Smartphone, Download, CloudOff } from 'lucide-react'
import { useEffect } from 'react'

const features = {
  'batch-pdf-processing': {
    title: 'Batch PDF Processing',
    description: 'Process multiple PDF files simultaneously with PDF Kigali\'s batch operations. Merge, compress, convert, or split multiple documents in one session.',
    icon: Monitor,
    benefits: [
      'Merge unlimited PDF files in a single operation',
      'Compress multiple PDFs with same settings',
      'Convert batch of Word docs to PDF',
      'Split large PDF into multiple files at once',
      'Extract pages from multiple documents',
      'Reorder pages across multiple PDFs',
      'No queue waiting - all local processing',
      'Consistent settings across all files',
    ],
    useCases: [
      'Combine monthly invoices into one PDF',
      'Compress batch of reports for email',
      'Convert multiple Word docs to PDF for archive',
      'Split large manual into chapter PDFs',
    ],
    relatedTools: ['/merge-pdf', '/compress-pdf', '/split-pdf', '/word-to-pdf', '/pdf-to-word'],
    comparison: {
      pdfKigali: 'Free, unlimited batch processing locally',
      pdfGear: 'Batch processing in desktop app only',
      smallpdf: 'Limited to 2 files/day on free tier',
      ilovepdf: 'Limited batch on free tier',
    },
  },
  'offline-pdf-tools': {
    title: 'Offline-Capable PDF Tools',
    description: 'PDF Kigali works offline after initial load. All PDF processing happens in your browser using WebAssembly - no internet connection required for core tools.',
    icon: CloudOff,
    benefits: [
      'Works completely offline after first visit',
      'No server dependency for PDF operations',
      'Process sensitive documents without internet',
      'Ideal for air-gapped environments',
      'No data leaves your device ever',
      'Service worker caches all assets',
      'Instant loading on repeat visits',
      'Zero latency - no network round trips',
    ],
    useCases: [
      'Process confidential documents offline',
      'Work on PDFs during travel/no WiFi',
      'Secure environments with no internet',
      'Fast processing without network delays',
    ],
    relatedTools: ['/merge-pdf', '/compress-pdf', '/split-pdf', '/rotate-pdf-pages', '/delete-pdf-pages', '/extract-pdf-pages', '/reorder-pdf-pages', '/pdf-to-word', '/word-to-pdf', '/jpg-to-pdf'],
    comparison: {
      pdfKigali: 'Fully offline after initial load',
      pdfGear: 'Desktop app works offline',
      smallpdf: 'Requires internet connection',
      ilovepdf: 'Requires internet connection',
    },
  },
  'privacy-first-pdf-processing': {
    title: 'Privacy-First PDF Processing',
    description: 'Your documents never leave your browser. PDF Kigali processes everything locally using WebAssembly - no uploads, no cloud storage, no tracking.',
    icon: Shield,
    benefits: [
      '100% client-side processing for most tools',
      'Files never uploaded to any server',
      'No document storage or database',
      'No account creation or tracking',
      'Translation uses direct API calls from browser',
      'No analytics on document content',
      'Open source - verify the code yourself',
      'GDPR/CCPA compliant by design',
    ],
    useCases: [
      'Legal documents and contracts',
      'Medical records and health data',
      'Financial statements and tax returns',
      'Personal identification documents',
      'Corporate confidential information',
    ],
    relatedTools: ['/merge-pdf', '/compress-pdf', '/split-pdf', '/pdf-to-word', '/word-to-pdf', '/jpg-to-pdf', '/rotate-pdf-pages', '/protect-pdf', '/unlock-pdf', '/sign-pdf'],
    comparison: {
      pdfKigali: 'Local processing, no uploads ever',
      pdfGear: 'Local desktop processing',
      smallpdf: 'Uploads to cloud servers',
      ilovepdf: 'Uploads to cloud servers',
    },
  },
  'no-signup-pdf-tools': {
    title: 'No Sign-Up Required',
    description: 'Start using PDF Kigali instantly. No registration, no email verification, no password management. Just open the website and start working.',
    icon: User,
    benefits: [
      'Zero friction - immediate access',
      'No personal data collected',
      'No email spam or marketing',
      'No account to manage or delete',
      'Works in incognito/private mode',
      'Shareable tool links work for anyone',
      'Perfect for one-time tasks',
      'No vendor lock-in',
    ],
    useCases: [
      'Quick one-time PDF task',
      'Public/shared computer usage',
      'Privacy-conscious users',
      'Testing before committing',
      'Sharing tools with colleagues',
    ],
    relatedTools: ['/merge-pdf', '/compress-pdf', '/split-pdf', '/pdf-to-word', '/word-to-pdf', '/jpg-to-pdf', '/translate-pdf', '/sign-pdf'],
    comparison: {
      pdfKigali: 'No account, instant access',
      pdfGear: 'No account for desktop app',
      smallpdf: 'Account required for Pro features',
      ilovepdf: 'Account required for Premium',
    },
  },
}

export default function FeaturePage({ featureId }) {
  const { t } = useTranslation()
  const feature = features[featureId] || features['batch-pdf-processing']
  const Icon = feature.icon

  useEffect(() => {
    document.title = `${feature.title} | PDF Kigali Features`
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', feature.description)
  }, [feature])

  return (
    <main className="feature-page">
      <section className="feature-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">{t('common.homeBreadcrumb')}</a>
            <span>/</span>
            <a href="/features">{t('features.title')}</a>
            <span>/</span>
            <span>{feature.title}</span>
          </nav>
          <div className="feature-header">
            <div className="feature-icon-large"><Icon size={48} /></div>
            <div>
              <h1>{feature.title}</h1>
              <p className="lead">{feature.description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="feature-benefits">
        <div className="container">
          <h2>Key Benefits</h2>
          <ul className="benefits-grid">
            {feature.benefits.map((benefit, index) => (
              <li key={index} className="benefit-card">
                <CheckCircle size={24} className="benefit-icon" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="feature-use-cases">
        <div className="container">
          <h2>Perfect For</h2>
          <ul className="use-cases-list">
            {feature.useCases.map((useCase, index) => (
              <li key={index}>{useCase}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="feature-comparison">
        <div className="container">
          <h2>How PDF Kigali Compares</h2>
          <div className="comparison-table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Aspect</th>
                  <th>PDF Kigali</th>
                  <th>PDF Gear</th>
                  <th>Smallpdf</th>
                  <th>iLovePDF</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(feature.comparison).map(([key, value]) => (
                  <tr key={key}>
                    <td><strong>{key.charAt(0).toUpperCase() + key.slice(1)}</strong></td>
                    <td className="highlight">{value}</td>
                    <td>{feature.comparison[key.replace('pdfKigali', 'pdfGear')] || 'N/A'}</td>
                    <td>{feature.comparison[key.replace('pdfKigali', 'smallpdf')] || 'N/A'}</td>
                    <td>{feature.comparison[key.replace('pdfKigali', 'ilovepdf')] || 'N/A'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="feature-tools">
        <div className="container">
          <h2>Tools with This Feature</h2>
          <div className="tools-grid">
            {feature.relatedTools.map((toolPath) => {
              const toolName = toolPath.replace('/', '').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
              return (
                <a key={toolPath} href={toolPath} className="tool-link">
                  <Download size={24} />
                  <span>{toolName}</span>
                  <ArrowRight size={18} />
                </a>
              )
            })}
          </div>
        </div>
      </section>

      <section className="feature-cta">
        <div className="container">
          <h2>Experience {feature.title}</h2>
          <p>Free, private, and works offline. Try it now.</p>
          <a href={feature.relatedTools[0]} className="btn primary">
            <ArrowRight size={18} />
            Try It Free
          </a>
        </div>
      </section>
    </main>
  )
}