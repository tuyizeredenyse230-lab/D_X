import { ArrowRight, Lock, Search } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Hero() {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const search = (event) => {
    event.preventDefault()
    const value = query.toLowerCase()
    const tool = [
      ['splitPdf', '/split-pdf', ['split']],
      ['rotatePdf', '/rotate-pdf-pages', ['rotate']],
      ['deletePdf', '/delete-pdf-pages', ['delete']],
      ['extractPdf', '/extract-pdf-pages', ['extract']],
      ['reorderPdf', '/reorder-pdf-pages', ['reorder']],
      ['annotatePdf', '/annotate-pdf', ['annotate', 'highlight']],
      ['fillPdf', '/fill-pdf-form', ['fill', 'form']],
      ['signPdf', '/sign-pdf', ['sign']],
      ['protectPdf', '/protect-pdf', ['protect']],
      ['unlockPdf', '/unlock-pdf', ['unlock']],
      ['jpgToPdf', '/jpg-to-pdf', ['jpg']],
      ['compressPdf', '/compress-pdf', ['compress']],
      ['mergePdf', '/merge-pdf', ['merge']],
      ['wordToPdf', '/word-to-pdf', ['word']],
      ['translatePdf', '/translate-pdf', ['translate']],
      ['pdfToWord', '/pdf-to-word', ['pdf']],
    ].find(([key, , aliases]) => value.includes(t(`tools.${key}.0`).toLowerCase()) || aliases.some((term) => value.includes(term)))
    if (tool) navigate(tool[1])
  }
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="eyebrow">{t('home.eyebrow')}</div>
        <h1>{t('home.titleStart')} <span>{t('home.titleEnd')}</span></h1>
        <p>{t('home.description')}</p>
        <form className="hero-search" onSubmit={search}>
          <Search size={20} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('home.searchPlaceholder')} aria-label={t('nav.searchTools')} />
          <button type="submit">{t('home.findTool')} <ArrowRight size={18} /></button>
        </form>
        <div className="privacy-line"><Lock size={15} /> {t('home.localPrivacy')}</div>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <div className="visual-orbit orbit-one"></div>
        <div className="visual-orbit orbit-two"></div>
        <div className="document-stack">
          <div className="document-card back"></div>
          <div className="document-card front">
            <div className="pdf-icon">PDF</div>
            <div className="doc-lines"><i></i><i></i><i></i><i></i></div>
          </div>
        </div>
        <div className="floating-badge badge-top">✓ {t('home.secure')}</div>
        <div className="floating-badge badge-bottom">{t('home.fast')}</div>
      </div>
    </section>
  )
}
