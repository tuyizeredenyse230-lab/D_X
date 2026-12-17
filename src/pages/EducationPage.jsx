import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { BookOpen, FileText, CheckCircle, ArrowRight, Home } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function EducationPage() {
  const { t } = useTranslation()
  useEffect(() => {
    document.title = 'Education | PDF Resources for Students & Teachers - PDF Kigali'
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', 'PDF Kigali education resources for students and teachers. Free PDF tools for academic work.')
  }, [])

  return (
    <main className="tool-page education-page">
      <div className="breadcrumb">
        <Link to="/"><Home size={14} /> {t('toolShell.breadcrumbHome')}</Link>
        <span className="separator"><ArrowRight size={14} /></span>
        <span>Education</span>
      </div>
      <div className="tool-page-header">
        <span className="tool-page-icon" style={{ '--tool-accent': '#dc2626' }}>
          <BookOpen size={32} />
        </span>
        <div>
          <h1>PDF Kigali for Education</h1>
          <p className="lead">Free PDF tools for students, teachers, and academic institutions. Process assignments, worksheets, and research papers.</p>
        </div>
      </div>

      <section className="education-use-cases">
        <div className="container">
          <h2>Education Use Cases</h2>
          <div className="use-cases-grid">
            <article className="use-case-card">
              <CheckCircle size={24} />
              <h3>Students</h3>
              <p>Convert, merge, and edit assignments. Combine research papers into one PDF.</p>
            </article>
            <article className="use-case-card">
              <CheckCircle size={24} />
              <h3>Teachers</h3>
              <p>Create worksheets, grade papers, and share class materials as PDFs.</p>
            </article>
            <article className="use-case-card">
              <CheckCircle size={24} />
              <h3>Institutions</h3>
              <p>Process administrative documents, forms, and records efficiently.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="education-tools">
        <div className="container">
          <h2>Useful Tools for Education</h2>
          <div className="tools-grid">
            <Link to="/merge-pdf" className="tool-link">Merge Assignments</Link>
            <Link to="/compress-pdf" className="tool-link">Compress for Email</Link>
            <Link to="/pdf-to-word" className="tool-link">PDF to Word</Link>
            <Link to="/word-to-pdf" className="tool-link">Word to PDF</Link>
            <Link to="/protect-pdf" className="tool-link">Protect Student Work</Link>
            <Link to="/sign-pdf" className="tool-link">Sign Permission Forms</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
