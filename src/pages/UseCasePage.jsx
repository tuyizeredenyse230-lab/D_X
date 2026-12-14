import { useTranslation } from 'react-i18next'
import { ArrowRight, FileText, Download, Upload, Shield, Zap, CheckCircle } from 'lucide-react'
import { useEffect } from 'react'

const useCases = {
  'merge-multiple-pdfs': {
    title: 'Merge Multiple PDFs into One Document',
    description: 'Combine multiple PDF files into a single document in seconds. Perfect for combining invoices, reports, chapters, or scanned documents.',
    keywords: ['merge pdf', 'combine pdf', 'join pdf files', 'merge multiple pdfs'],
    steps: [
      'Upload the PDF files you want to combine',
      'Arrange them in your preferred order by dragging',
      'Click "Merge PDFs" to combine them',
      'Download the merged PDF instantly',
    ],
    benefits: [
      'Preserves original page order within each file',
      'No quality loss during merging',
      'Processes locally - files never leave your browser',
      'Handle multiple files at once',
      'Free with no daily limits',
    ],
    relatedTools: ['/merge-pdf', '/split-pdf', '/reorder-pdf-pages'],
  },
  'compress-pdf-for-email': {
    title: 'Compress PDF for Email Attachments',
    description: 'Reduce PDF file size to meet email attachment limits while maintaining readable quality. Choose from three compression levels.',
    keywords: ['compress pdf', 'reduce pdf size', 'pdf compressor', 'shrink pdf for email'],
    steps: [
      'Upload your PDF document',
      'Select compression level (Low/Medium/High)',
      'Preview the estimated size reduction',
      'Download the compressed PDF',
    ],
    benefits: [
      'Three compression levels for different needs',
      'Low: minimal quality loss, fast processing',
      'Medium: balanced size and quality',
      'High: maximum compression for small files',
      'Local processing - no upload to servers',
    ],
    relatedTools: ['/compress-pdf', '/merge-pdf', '/split-pdf'],
  },
  'convert-pdf-to-word-for-editing': {
    title: 'Convert PDF to Word for Editing',
    description: 'Transform PDF documents into editable Word (.docx) files. Extract text, tables, and basic formatting for further editing.',
    keywords: ['pdf to word', 'convert pdf to docx', 'pdf to word converter', 'editable pdf'],
    steps: [
      'Upload your PDF file',
      'Click "Convert to Word"',
      'Wait for text extraction to complete',
      'Download the editable .docx file',
    ],
    benefits: [
      'Extracts selectable text from PDFs',
      'Preserves basic formatting (headings, paragraphs)',
      'Works with multi-page documents',
      'Local processing for privacy',
      'Free alternative to Adobe Acrobat',
    ],
    relatedTools: ['/pdf-to-word', '/word-to-pdf', '/jpg-to-pdf'],
  },
  'sign-pdf-documents-online': {
    title: 'Sign PDF Documents Online',
    description: 'Add legally binding electronic signatures to PDF documents. Draw, type, or upload your signature image.',
    keywords: ['sign pdf', 'pdf signature', 'esign pdf', 'digital signature pdf', 'sign document online'],
    steps: [
      'Upload the PDF you need to sign',
      'Create your signature (draw, type, or upload)',
      'Place the signature on the document',
      'Download the signed PDF',
    ],
    benefits: [
      'Three signature methods: draw, type, upload',
      'Add signing date automatically',
      'Multiple signatures per document',
      'Processed locally - document stays private',
      'Free alternative to DocuSign for simple signing',
    ],
    relatedTools: ['/sign-pdf', '/fill-pdf-form', '/protect-pdf'],
  },
  'translate-pdf-documents': {
    title: 'Translate PDF Documents',
    description: 'Translate PDF text into 100+ languages using free translation APIs. Create a new translated PDF while preserving page layout.',
    keywords: ['translate pdf', 'pdf translator', 'pdf translation', 'translate document', 'multilingual pdf'],
    steps: [
      'Upload your PDF document',
      'Select source and target languages',
      'Text is extracted and translated in browser',
      'Download the translated PDF',
    ],
    benefits: [
      'Supports 100+ languages',
      'Uses free translation APIs (MyMemory, LibreTranslate)',
      'Preserves page structure and order',
      'Original PDF never uploaded',
      'Free alternative to paid translation services',
    ],
    relatedTools: ['/translate-pdf', '/pdf-to-word', '/word-to-pdf'],
  },
  'protect-pdf-with-password': {
    title: 'Protect PDF with Password',
    description: 'Encrypt PDF files with strong passwords and set permissions for printing, copying, and editing.',
    keywords: ['protect pdf', 'password protect pdf', 'encrypt pdf', 'secure pdf', 'pdf password'],
    steps: [
      'Upload your PDF file',
      'Set a strong opening password',
      'Choose permission restrictions (optional)',
      'Download the encrypted PDF',
    ],
    benefits: [
      'AES-256 encryption for strong security',
      'Control printing, copying, editing permissions',
      'Password processed locally - never logged',
      'Free alternative to Adobe Acrobat security',
      'Works on any device with a browser',
    ],
    relatedTools: ['/protect-pdf', '/unlock-pdf', '/sign-pdf'],
  },
  'split-large-pdf-files': {
    title: 'Split Large PDF Files',
    description: 'Divide large PDF documents into smaller files by page ranges, equal groups, or individual pages.',
    keywords: ['split pdf', 'divide pdf', 'separate pdf pages', 'split pdf by page', 'extract pages from pdf'],
    steps: [
      'Upload the PDF you want to split',
      'Choose split method (ranges, groups, or pages)',
      'Configure your split settings',
      'Download individual PDFs or a ZIP archive',
    ],
    benefits: [
      'Multiple split methods for flexibility',
      'Extract specific page ranges',
      'Split into equal page groups',
      'Extract each page as separate file',
      'Download all as convenient ZIP',
    ],
    relatedTools: ['/split-pdf', '/extract-pdf-pages', '/merge-pdf'],
  },
  'convert-jpg-to-pdf': {
    title: 'Convert JPG Images to PDF',
    description: 'Combine multiple JPG images into a single, organized PDF document. Perfect for scanned documents, photos, and screenshots.',
    keywords: ['jpg to pdf', 'image to pdf', 'convert jpg to pdf', 'photos to pdf', 'scan to pdf'],
    steps: [
      'Upload your JPG images',
      'Arrange images in desired order',
      'Choose page size (A4, Letter, Original)',
      'Select fit mode (Contain or Cover)',
      'Download the combined PDF',
    ],
    benefits: [
      'Batch convert multiple images at once',
      'Customizable page size and orientation',
      'Contain mode preserves entire image',
      'Cover mode fills page completely',
      'Local processing - images stay private',
    ],
    relatedTools: ['/jpg-to-pdf', '/pdf-to-word', '/compress-pdf'],
  },
}

export default function UseCasePage({ useCaseId }) {
  const { t } = useTranslation()
  const useCase = useCases[useCaseId] || useCases['merge-multiple-pdfs']

  useEffect(() => {
    document.title = `${useCase.title} | PDF Kigali`
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', useCase.description)
  }, [useCase])

  return (
    <main className="use-case-page">
      <section className="use-case-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">{t('common.homeBreadcrumb')}</a>
            <span>/</span>
            <a href="/use-cases">{t('useCases.title')}</a>
            <span>/</span>
            <span>{useCase.title}</span>
          </nav>
          <h1>{useCase.title}</h1>
          <p className="lead">{useCase.description}</p>
        </div>
      </section>

      <section className="use-case-steps">
        <div className="container">
          <h2>How to {useCase.title.toLowerCase()}</h2>
          <ol className="steps-list">
            {useCase.steps.map((step, index) => (
              <li key={index} className="step-item">
                <span className="step-number">{index + 1}</span>
                <span className="step-text">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="use-case-benefits">
        <div className="container">
          <h2>Why Use PDF Kigali?</h2>
          <ul className="benefits-list">
            {useCase.benefits.map((benefit, index) => (
              <li key={index} className="benefit-item">
                <CheckCircle size={20} className="benefit-icon" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="use-case-tools">
        <div className="container">
          <h2>Related Tools</h2>
          <div className="tools-grid">
            {useCase.relatedTools.map((toolPath) => {
              const toolName = toolPath.replace('/', '').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
              return (
                <a key={toolPath} href={toolPath} className="tool-link">
                  <FileText size={24} />
                  <span>{toolName}</span>
                  <ArrowRight size={18} />
                </a>
              )
            })}
          </div>
        </div>
      </section>

      <section className="use-case-cta">
        <div className="container">
          <h2>Start {useCase.title.toLowerCase()} Now</h2>
          <p>Free, private, and no installation required.</p>
          <a href={useCase.relatedTools[0]} className="btn primary">
            <ArrowRight size={18} />
            Try It Free
          </a>
        </div>
      </section>
    </main>
  )
}