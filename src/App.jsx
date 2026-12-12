import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import PDFToWord from './pages/PDFToWord'
import JPGToPDF from './pages/JPGToPDF'
import CompressPDF from './pages/CompressPDF'
import MergePDF from './pages/MergePDF'
import WordToPDF from './pages/WordToPDF'
import About from './pages/About'
import Privacy from './pages/Privacy'
import SplitPDF from './pages/SplitPDF'
import RotatePDF from './pages/RotatePDF'
import DeletePDFPages from './pages/DeletePDFPages'
import ExtractPDFPages from './pages/ExtractPDFPages'
import ReorderPDFPages from './pages/ReorderPDFPages'
import TranslatePDF from './pages/TranslatePDF'
import ComingSoon from './pages/ComingSoon'

const PdfToolPage = lazy(() => import('./pages/PdfToolPage'))

export default function App() {
  const { t, i18n } = useTranslation()
  useEffect(() => {
    document.title = t('meta.title')
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', t('meta.description'))
  }, [i18n.resolvedLanguage, t])
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pdf-to-word" element={<PDFToWord />} />
        <Route path="/translate-pdf" element={<TranslatePDF />} />
        <Route path="/ai/pdf-translator" element={<TranslatePDF />} />
        <Route path="/jpg-to-pdf" element={<JPGToPDF />} />
        <Route path="/compress-pdf" element={<CompressPDF />} />
        <Route path="/merge-pdf" element={<MergePDF />} />
        <Route path="/word-to-pdf" element={<WordToPDF />} />
        <Route path="/split-pdf" element={<SplitPDF />} />
        <Route path="/rotate-pdf-pages" element={<RotatePDF />} />
        <Route path="/delete-pdf-pages" element={<DeletePDFPages />} />
        <Route path="/extract-pdf-pages" element={<ExtractPDFPages />} />
        <Route path="/reorder-pdf-pages" element={<ReorderPDFPages />} />
        <Route path="/annotate-pdf" element={<Suspense fallback={<main className="tool-page">{t('common.loading')}</main>}><PdfToolPage key="annotate" mode="annotate" /></Suspense>} />
        <Route path="/fill-pdf-form" element={<Suspense fallback={<main className="tool-page">{t('common.loading')}</main>}><PdfToolPage key="fill" mode="fill" /></Suspense>} />
        <Route path="/sign-pdf" element={<Suspense fallback={<main className="tool-page">{t('common.loading')}</main>}><PdfToolPage key="sign" mode="sign" /></Suspense>} />
        <Route path="/protect-pdf" element={<Suspense fallback={<main className="tool-page">{t('common.loading')}</main>}><PdfToolPage key="protect" mode="protect" /></Suspense>} />
        <Route path="/unlock-pdf" element={<Suspense fallback={<main className="tool-page">{t('common.loading')}</main>}><PdfToolPage key="unlock" mode="unlock" /></Suspense>} />
        <Route path="/about" element={<About />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<ComingSoon />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}
