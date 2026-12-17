import { useTranslation } from 'react-i18next'
import { useEffect, useState } from 'react'
import { ArrowRight, ArrowLeft, Home, HelpCircle, FileText, Check, Zap, Shield } from 'lucide-react'
import { Link } from 'react-router-dom'

const FAQS = [
  {
    id: '1',
    question: 'Is PDF Kigali really free?',
    answer: 'Yes, PDF Kigali is completely free. All 16+ PDF tools are available without any daily limits, subscriptions, or hidden costs. No account required.',
  },
  {
    id: '2',
    question: 'Do I need to install any software?',
    answer: 'No installation is required. PDF Kigali runs entirely in your web browser. Just open the website and start processing PDFs immediately.',
  },
  {
    id: '3',
    question: 'Is it safe to upload my documents?',
    answer: 'Your files never leave your browser. PDF Kigali processes everything locally using client-side technology. No documents are uploaded to any server.',
  },
  {
    id: '4',
    question: 'Can I use PDF Kigali offline?',
    answer: 'After your first visit, PDF Kigali works offline. Core PDF processing tools are cached and available without an internet connection.',
  },
  {
    id: '5',
    question: 'What file formats are supported?',
    answer: 'PDF Kigali supports PDF, Word (DOCX), JPG, PNG, Excel (XLSX), PowerPoint (PPTX), HTML, EPUB, RTF, TXT, and many other formats.',
  },
  {
    id: '6',
    question: 'Is there a file size limit?',
    answer: 'PDF Kigali supports files up to 100MB. Larger files may take longer to process depending on your device.',
  },
  {
    id: '7',
    question: 'Do I need to create an account?',
    answer: 'No account is required. You can use all PDF Kigali tools immediately without signing up or providing any personal information.',
  },
  {
    id: '8',
    question: 'Can I edit text in a PDF?',
    answer: 'Yes, use our Edit PDF or Annotate PDF tools to add text, comments, highlights, and drawings to your PDF documents.',
  },
  {
    id: '9',
    question: 'How do I merge multiple PDFs?',
    answer: 'Use the Merge PDF tool. Upload multiple PDF files, arrange them in order, and click Merge to combine them into one document.',
  },
  {
    id: '10',
    question: 'Can I password protect a PDF?',
    answer: 'Yes, use the Protect PDF tool to encrypt your documents with AES-256 encryption and set permission controls.',
  },
]

export default function FAQPage() {
  const { t } = useTranslation()
  const [openIds, setOpenIds] = useState(new Set())

  const toggleItem = (id) => {
    setOpenIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  useEffect(() => {
    document.title = 'FAQ | Frequently Asked Questions - PDF Kigali'
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', 'Find answers to common questions about PDF Kigali. Learn about our free PDF tools, privacy, and features.')
  }, [])

  return (
    <main className="tool-page faq-page">
      <div className="breadcrumb">
        <Link to="/"><Home size={14} /> {t('toolShell.breadcrumbHome')}</Link>
        <span className="separator"><ArrowRight size={14} /></span>
        <span>FAQ</span>
      </div>
      <div className="tool-page-header">
        <span className="tool-page-icon" style={{ '--tool-accent': '#2563eb' }}>
          <HelpCircle size={32} />
        </span>
        <div>
          <h1>Frequently Asked Questions</h1>
          <p className="lead">Find answers to common questions about PDF Kigali and our free PDF tools.</p>
        </div>
      </div>

      <section className="faq-list">
        <div className="container">
          <h2>Most Common Questions</h2>
          <div className="faq-accordion">
            {FAQS.map((faq) => {
              const isOpen = openIds.has(faq.id)
              return (
                <div key={faq.id} className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    className="faq-question"
                    onClick={() => toggleItem(faq.id)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <Check size={20} />
                  </button>
                  {isOpen && (
                    <div className="faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="faq-categories">
        <div className="container">
          <h2>Browse by Topic</h2>
          <div className="faq-categories-grid">
            <article className="faq-category-card">
              <FileText size={24} />
              <h3>Getting Started</h3>
              <p>Learn how to use PDF Kigali tools for the first time.</p>
              <Link to="/merge-pdf" className="btn secondary">Start Using Tools</Link>
            </article>
            <article className="faq-category-card">
              <Shield size={24} />
              <h3>Privacy & Security</h3>
              <p>Understand how we protect your documents and data.</p>
              <Link to="/privacy" className="btn secondary">Read Privacy Policy</Link>
            </article>
            <article className="faq-category-card">
              <Zap size={24} />
              <h3>Features & Limits</h3>
              <p>Learn about our tool capabilities and usage limits.</p>
              <Link to="/features/no-signup-pdf-tools" className="btn secondary">View Features</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="faq-cta">
        <div className="container">
          <h2>Still Need Help?</h2>
          <p>Contact our support team for assistance with PDF Kigali.</p>
          <Link to="/support" className="btn primary">Contact Support</Link>
        </div>
      </section>
    </main>
  )
}
