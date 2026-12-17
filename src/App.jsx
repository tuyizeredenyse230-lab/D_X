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
import ComparePage from './pages/ComparePage'
import UseCasePage from './pages/UseCasePage'
import FeaturePage from './pages/FeaturePage'
import LocalizedPage from './pages/LocalizedPage'
import RootPage from './pages/RootPage'
import BlogListingPage from './pages/BlogListingPage'
import BlogCategoryPage from './pages/BlogCategoryPage'
import BlogPostPage from './pages/BlogPostPage'
import TemplateListingPage from './pages/TemplateListingPage'
import TemplateCategoryPage from './pages/TemplateCategoryPage'
import FAQPage from './pages/FAQPage'
import DownloadPage from './pages/DownloadPage'
import TeamsPage from './pages/TeamsPage'
import PricingPage from './pages/PricingPage'
import SupportPage from './pages/SupportPage'
import EducationPage from './pages/EducationPage'

const PdfToolPage = lazy(() => import('./pages/PdfToolPage'))
const Terms = lazy(() => import('./pages/Terms'))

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
        <Route path="/terms" element={<Terms />} />

        {/* pSEO Comparison Pages */}
        <Route path="/compare/pdf-kigali-vs-pdf-gear" element={<ComparePage competitorId="pdf-gear" />} />
        <Route path="/compare/pdf-kigali-vs-smallpdf" element={<ComparePage competitorId="smallpdf" />} />
        <Route path="/compare/pdf-kigali-vs-ilovepdf" element={<ComparePage competitorId="ilovepdf" />} />
        <Route path="/compare/pdf-kigali-vs-adobe-acrobat" element={<ComparePage competitorId="adobe-acrobat" />} />
        <Route path="/compare/pdf-kigali-vs-pdf24" element={<ComparePage competitorId="pdf24" />} />

        {/* pSEO Use Case Pages */}
        <Route path="/use-cases/merge-multiple-pdfs" element={<UseCasePage useCaseId="merge-multiple-pdfs" />} />
        <Route path="/use-cases/compress-pdf-for-email" element={<UseCasePage useCaseId="compress-pdf-for-email" />} />
        <Route path="/use-cases/convert-pdf-to-word-for-editing" element={<UseCasePage useCaseId="convert-pdf-to-word-for-editing" />} />
        <Route path="/use-cases/sign-pdf-documents-online" element={<UseCasePage useCaseId="sign-pdf-documents-online" />} />
        <Route path="/use-cases/translate-pdf-documents" element={<UseCasePage useCaseId="translate-pdf-documents" />} />
        <Route path="/use-cases/protect-pdf-with-password" element={<UseCasePage useCaseId="protect-pdf-with-password" />} />
        <Route path="/use-cases/split-large-pdf-files" element={<UseCasePage useCaseId="split-large-pdf-files" />} />
        <Route path="/use-cases/convert-jpg-to-pdf" element={<UseCasePage useCaseId="convert-jpg-to-pdf" />} />

        {/* pSEO Feature Pages */}
        <Route path="/features/batch-pdf-processing" element={<FeaturePage featureId="batch-pdf-processing" />} />
        <Route path="/features/offline-pdf-tools" element={<FeaturePage featureId="offline-pdf-tools" />} />
        <Route path="/features/privacy-first-pdf-processing" element={<FeaturePage featureId="privacy-first-pdf-processing" />} />
        <Route path="/features/no-signup-pdf-tools" element={<FeaturePage featureId="no-signup-pdf-tools" />} />

        {/* Programmatic SEO pages from Smallpdf URLs CSV */}
        {/* Blog routes */}
        <Route path="/blog" element={<BlogListingPage />} />
        <Route path="/blog/:category" element={<BlogCategoryPage />} />
        <Route path="/blog/:category/:post" element={<BlogPostPage />} />
        <Route path="/blog/:post" element={<BlogPostPage />} />

        {/* Template routes */}
        <Route path="/templates" element={<TemplateListingPage />} />
        <Route path="/templates/:category" element={<TemplateCategoryPage />} />
        <Route path="/templates/:category/:sub" element={<TemplateCategoryPage />} />
        <Route path="/templates/:category/:sub/:item" element={<TemplateCategoryPage />} />

        {/* Static pages */}
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/download" element={<DownloadPage />} />
        <Route path="/teams" element={<TeamsPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/education" element={<EducationPage />} />

        {/* Localized blog routes */}
        <Route path="/:lang/blog" element={<BlogListingPage />} />
        <Route path="/:lang/blog/:category" element={<BlogCategoryPage />} />
        <Route path="/:lang/blog/:category/:post" element={<BlogPostPage />} />
        <Route path="/:lang/blog/:post" element={<BlogPostPage />} />

        {/* Localized template routes */}
        <Route path="/:lang/templates" element={<TemplateListingPage />} />
        <Route path="/:lang/templates/:category" element={<TemplateCategoryPage />} />
        <Route path="/:lang/templates/:category/:sub" element={<TemplateCategoryPage />} />
        <Route path="/:lang/templates/:category/:sub/:item" element={<TemplateCategoryPage />} />

        {/* Localized static pages */}
        <Route path="/:lang/faq" element={<FAQPage />} />
        <Route path="/:lang/download" element={<DownloadPage />} />
        <Route path="/:lang/teams" element={<TeamsPage />} />
        <Route path="/:lang/pricing" element={<PricingPage />} />
        <Route path="/:lang/support" element={<SupportPage />} />
        <Route path="/:lang/education" element={<EducationPage />} />

        {/* Catch-all dynamic routes */}
        <Route path="/:lang/:rest*" element={<LocalizedPage />} />
        <Route path="/:tool" element={<RootPage />} />

        <Route path="*" element={<ComingSoon />} />

        <Route path="*" element={<ComingSoon />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}
