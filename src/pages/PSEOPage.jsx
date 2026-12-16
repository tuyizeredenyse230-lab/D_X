import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { Home, FileText, Newspaper, Archive, ArrowRight, ArrowLeft, Shield, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import pseoPaths from '../data/pseoPaths.json'

const BASE_URL = 'https://pdfkigali.netlify.app'

const TOOL_NAMES = {
  'pdf-converter': 'PDF Converter',
  'pdf-to-word': 'PDF to Word',
  'word-to-pdf': 'Word to PDF',
  'jpg-to-pdf': 'JPG to PDF',
  'png-to-pdf': 'PNG to PDF',
  'webp-to-pdf': 'WEBP to PDF',
  'heic-to-pdf': 'HEIC to PDF',
  'bmp-to-pdf': 'BMP to PDF',
  'tiff-to-pdf': 'TIFF to PDF',
  'gif-to-pdf': 'GIF to PDF',
  'txt-to-pdf': 'TXT to PDF',
  'rtf-to-pdf': 'RTF to PDF',
  'odt-to-pdf': 'ODT to PDF',
  'ods-to-pdf': 'ODS to PDF',
  'odp-to-pdf': 'ODP to PDF',
  'ppt-to-pdf': 'PPT to PDF',
  'excel-to-pdf': 'Excel to PDF',
  'csv-to-pdf': 'CSV to PDF',
  'epub-to-pdf': 'EPUB to PDF',
  'html-to-pdf': 'HTML to PDF',
  'image-pdf': 'Image to PDF',
  'pages-to-pdf': 'Pages to PDF',
  'hwp-to-pdf': 'HWP to PDF',
  'merge-pdf': 'Merge PDF',
  'split-pdf': 'Split PDF',
  'compress-pdf': 'Compress PDF',
  'rotate-pdf': 'Rotate PDF',
  'protect-pdf': 'Protect PDF',
  'unlock-pdf': 'Unlock PDF',
  'sign-pdf': 'Sign PDF',
  'translate-pdf': 'Translate PDF',
  'edit-pdf': 'Edit PDF',
  'annotate-pdf': 'Annotate PDF',
  'fill-pdf-form': 'Fill PDF Form',
  'delete-pdf-pages': 'Delete PDF Pages',
  'extract-pdf-pages': 'Extract PDF Pages',
  'reorder-pdf-pages': 'Reorder PDF Pages',
  'organize-pdf': 'Organize PDF',
  'watermark-pdf': 'Watermark PDF',
  'redact-pdf': 'Redact PDF',
  'flatten-pdf': 'Flatten PDF',
  'repair-pdf': 'Repair PDF',
  'optimize-pdf': 'Optimize PDF',
  'pdf-ocr': 'PDF OCR',
  'pdf-reader': 'PDF Reader',
  'pdf-summarizer': 'PDF Summarizer',
  'pdf-scanner': 'PDF Scanner',
  'pdf-statistics': 'PDF Statistics',
  'chat-pdf': 'Chat PDF',
  'ai-pdf': 'AI PDF',
  'question-generator': 'PDF Question Generator',
  'zip-to-pdf': 'ZIP to PDF',
  'pdf-to-zip': 'PDF to ZIP',
  'accessible-pdf': 'Accessible PDF',
}

const LANGUAGE_NAMES = {
  ar: 'Arabic', cn: 'Chinese (Simplified)', da: 'Danish', de: 'German',
  en: 'English', es: 'Spanish', fr: 'French', hi: 'Hindi', id: 'Indonesian',
  it: 'Italian', jp: 'Japanese', kr: 'Korean', 'ms-MY': 'Malay',
  nb: 'Norwegian', nl: 'Dutch', pl: 'Polish', pt: 'Portuguese',
  ru: 'Russian', sv: 'Swedish', th: 'Thai', tr: 'Turkish', uk: 'Ukrainian',
  vi: 'Vietnamese', 'zh-TW': 'Chinese (Traditional)',
}

const LANGUAGE_CODES = {
  ar: true, cn: true, da: true, de: true, en: true, es: true, fr: true,
  hi: true, id: true, it: true, jp: true, kr: true, 'ms-MY': true,
  nb: true, nl: true, pl: true, pt: true, ru: true, sv: true, th: true,
  tr: true, uk: true, vi: true, 'zh-TW': true,
}

function slugToTitle(slug) {
  if (TOOL_NAMES[slug]) return TOOL_NAMES[slug]
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

function getPathType(pathname) {
  const segments = pathname.split('/').filter(Boolean)
  if (segments.length <= 1) return 'home'
  if (pathname.includes('/blog')) return 'blog'
  if (pathname.startsWith('/templates')) return 'templates'
  return 'tool'
}

function relatedToolsFor(slug) {
  const s = slug.toLowerCase()
  const tools = []
  const add = (path) => {
    if (path && !tools.includes(path)) tools.push(path)
  }
  if (/merge|combine|join/.test(s)) add('/merge-pdf')
  if (/split|separate|divide/.test(s)) add('/split-pdf')
  if (/compress|shrink|reduce/.test(s)) add('/compress-pdf')
  if (/word|docx/.test(s)) add('/pdf-to-word')
  if (/jpg|jpeg|image|png|photo/.test(s)) add('/jpg-to-pdf')
  if (/protect|password|encrypt/.test(s)) add('/protect-pdf')
  if (/unlock/.test(s)) add('/unlock-pdf')
  if (/sign|signature/.test(s)) add('/sign-pdf')
  if (/translate/.test(s)) add('/translate-pdf')
  if (/rotate/.test(s)) add('/rotate-pdf-pages')
  if (/delete|remove/.test(s)) add('/delete-pdf-pages')
  if (/extract/.test(s)) add('/extract-pdf-pages')
  if (/reorder|organize/.test(s)) add('/reorder-pdf-pages')
  if (/form|fill/.test(s)) add('/fill-pdf-form')
  if (/annotate|edit/.test(s)) add('/annotate-pdf')
  if (tools.length === 0) add('/merge-pdf'), add('/compress-pdf'), add('/split-pdf')
  return tools.slice(0, 3)
}

function getDisplayInfo(pathname) {
  const segments = pathname.split('/').filter(Boolean)
  const lang = segments[0]
  const last = segments[segments.length - 1]
  const type = getPathType(pathname)
  const baseTitle = slugToTitle(last)
  const isLanguageHome = segments.length === 1 && !!LANGUAGE_CODES[last]

  let title
  let description
  let eyebrow

  if (type === 'home') {
    title = isLanguageHome ? `${LANGUAGE_NAMES[lang] || lang} PDF Tools` : 'PDF Kigali - Free Online PDF Tools'
    description = isLanguageHome
      ? `Free PDF tools for ${LANGUAGE_NAMES[lang] || lang} speakers. Convert, compress, merge, split, edit, sign, and translate PDFs in your browser. No installation required.`
      : 'PDF Kigali offers free, browser-based PDF tools to convert, compress, merge, split, edit, sign, and translate PDFs. No installation required.'
    eyebrow = isLanguageHome ? `${LANGUAGE_NAMES[lang] || lang} PDF Tools` : 'PDF Kigali'
  } else if (type === 'blog') {
    title = `${baseTitle} | PDF Kigali Blog`
    description = `Read about ${baseTitle.toLowerCase()} and PDF productivity tips. Free browser-based PDF tools from PDF Kigali.`
    eyebrow = 'Blog'
  } else if (type === 'templates') {
    title = `${baseTitle} Templates | PDF Kigali`
    description = `Free ${baseTitle.toLowerCase()} templates and document examples. Download and customize PDF templates with PDF Kigali.`
    eyebrow = 'Templates'
  } else {
    title = `${baseTitle} - PDF Kigali`
    description = `Free online ${baseTitle}. Process PDFs locally in your browser with PDF Kigali - no installation, no signup, no daily limits.`
    eyebrow = 'PDF Tools'
  }

  return { title, description, eyebrow, type, baseTitle, last, lang, related: relatedToolsFor(last) }
}

export default function PSEOPage({ pathname }) {
  const { t } = useTranslation()
  const info = getDisplayInfo(pathname)
  const valid = Object.prototype.hasOwnProperty.call(pseoPaths, pathname)

  useEffect(() => {
    document.title = info.title
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', info.description)
    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) canonical.setAttribute('href', `${BASE_URL}${pathname}`)
  }, [pathname, info.title, info.description])

  if (!valid) {
    return (
      <main className="tool-page info-page coming-soon-page">
        <div className="coming-soon-card">
          <span className="coming-soon-icon" aria-hidden="true">
            <FileText size={25} />
          </span>
          <p className="eyebrow">{t('megaMenu.notFoundLabel')}</p>
          <h1>{t('megaMenu.notFoundTitle')}</h1>
          <p>{t('megaMenu.notFoundDescription')}</p>
          <Link className="primary-button coming-soon-home" to="/">
            <ArrowLeft size={16} aria-hidden="true" />
            {t('common.backHome')}
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="tool-page pseo-page">
      <div className="breadcrumb">
        <Link to="/"><Home size={14} /> {t('toolShell.breadcrumbHome')}</Link>
        <span className="separator"><ArrowRight size={14} /></span>
        <span>{info.eyebrow}</span>
        {info.type !== 'home' && (
          <>
            <span className="separator"><ArrowRight size={14} /></span>
            <span>{info.title}</span>
          </>
        )}
      </div>
      <div className="tool-page-header">
        <span className="tool-page-icon" style={{ '--tool-accent': '#2563eb' }}>
          {info.type === 'blog' ? <Newspaper size={28} /> : info.type === 'templates' ? <Archive size={28} /> : <FileText size={28} />}
        </span>
        <div>
          <h1>{info.title}</h1>
          <p className="lead">{info.description}</p>
        </div>
      </div>
      <section className="pseo-content">
        <div className="container">
          <h2>{info.type === 'home' ? 'Free PDF Tools' : `About ${info.baseTitle}`}</h2>
          <p>
            PDF Kigali provides free, privacy-first PDF tools that run entirely in your browser.{' '}
            {info.type === 'tool'
              ? `Use ${info.baseTitle.toLowerCase()} to process your documents locally - no files are uploaded to any server.`
              : info.type === 'blog'
              ? 'Explore our blog for guides, tutorials, and PDF productivity tips.'
              : 'Browse our collection of free document templates and examples.'}
          </p>
          <div className="feature-grid">
            <article className="feature-card"><Shield size={20} /> Private processing - files stay in your browser</article>
            <article className="feature-card"><Zap size={20} /> No installation or signup required</article>
            <article className="feature-card"><FileText size={20} /> Free with no daily task limits</article>
          </div>
        </div>
      </section>
      <section className="pseo-related">
        <div className="container">
          <h2>Related Tools</h2>
          <div className="tools-grid">
            {info.related.map((toolPath) => {
              const toolName = slugToTitle(toolPath.replace('/', ''))
              return (
                <a key={toolPath} href={toolPath} className="tool-link">
                  <FileText size={20} />
                  <span>{toolName}</span>
                  <ArrowRight size={16} />
                </a>
              )
            })}
          </div>
        </div>
      </section>
      <section className="pseo-cta">
        <div className="container">
          <h2>Try PDF Kigali Today</h2>
          <p>Free, private, and works offline. Start processing PDFs instantly.</p>
          <a href={info.related[0] || '/merge-pdf'} className="btn primary">
            <ArrowRight size={18} />
            {info.type === 'home' ? 'Get Started' : 'Try It Free'}
          </a>
        </div>
      </section>
    </main>
  )
}
