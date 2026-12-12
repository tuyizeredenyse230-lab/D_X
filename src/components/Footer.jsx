import { FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()
  const year = 2026
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <Link className="brand footer-brand" to="/"><span className="brand-mark"><FileText size={22} /></span><span>Docu<span>Flow</span></span></Link>
          <p>{t('footer.description')}</p>
        </div>
        <div>
          <h4>{t('footer.tools')}</h4>
          <Link to="/pdf-to-word">{t('tools.pdfToWord.0')}</Link>
          <Link to="/translate-pdf">{t('tools.translatePdf.0')}</Link>
          <Link to="/jpg-to-pdf">{t('tools.jpgToPdf.0')}</Link>
          <Link to="/compress-pdf">{t('tools.compressPdf.0')}</Link>
          <Link to="/merge-pdf">{t('tools.mergePdf.0')}</Link>
          <Link to="/word-to-pdf">{t('tools.wordToPdf.0')}</Link>
          <Link to="/split-pdf">{t('tools.splitPdf.0')}</Link>
          <Link to="/rotate-pdf-pages">{t('tools.rotatePdf.0')}</Link>
          <Link to="/delete-pdf-pages">{t('tools.deletePdf.0')}</Link>
          <Link to="/extract-pdf-pages">{t('tools.extractPdf.0')}</Link>
          <Link to="/reorder-pdf-pages">{t('tools.reorderPdf.0')}</Link>
        </div>
        <div>
          <h4>{t('footer.company')}</h4>
          <Link to="/about">{t('footer.about')}</Link>
          <Link to="/privacy">{t('footer.privacy')}</Link>
          <a href="#terms">{t('footer.terms')}</a>
        </div>
      </div>
      <div className="footer-bottom">{t('footer.copyright', { year })}</div>
    </footer>
  )
}
