import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { FileText, Newspaper, Clock, Users, Zap, Shield, ArrowRight, Home } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import blogPosts from '../data/blogPosts.json'

const BASE_URL = 'https://pdfkigali.netlify.app'

const CATEGORY_INFO = {
  'how-to': { title: 'How-To Guides', description: 'Step-by-step tutorials for PDF tasks', icon: FileText },
  'product-updates': { title: 'Product Updates', description: 'Latest news and features from PDF Kigali', icon: Zap },
  'compare': { title: 'Comparisons', description: 'PDF Kigali vs other PDF tools', icon: Users },
  'explainers': { title: 'Explainers', description: 'Learn about PDF formats and features', icon: Clock },
  'business-guides': { title: 'Business Guides', description: 'PDF solutions for business workflows', icon: Briefcase },
  'templates': { title: 'Templates', description: 'Free document templates and guides', icon: FileText },
  'help-center': { title: 'Help Center', description: 'Troubleshooting and support articles', icon: Shield },
  'general': { title: 'General', description: 'General PDF topics and news', icon: Newspaper },
}

function getLangFromPath(pathname) {
  const segments = pathname.split('/').filter(Boolean)
  return segments[0] === 'blog' ? 'en' : segments[0]
}

export default function BlogListingPage() {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const lang = getLangFromPath(pathname)
  const posts = Object.values(blogPosts.posts).filter(p => p.language === lang || lang === 'en')
  const recentPosts = posts.slice(0, 12)

  useEffect(() => {
    document.title = `PDF Blog | Free PDF Guides & Tutorials - PDF Kigali`
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', 'Explore the PDF Kigali blog for guides, tutorials, and news about PDF tools, conversion, editing, and productivity.')
  }, [])

  return (
    <main className="tool-page blog-listing-page">
      <div className="breadcrumb">
        <Link to="/"><Home size={14} /> {t('toolShell.breadcrumbHome')}</Link>
        <span className="separator"><ArrowRight size={14} /></span>
        <span>Blog</span>
      </div>
      <div className="tool-page-header">
        <span className="tool-page-icon" style={{ '--tool-accent': '#7c3aed' }}>
          <Newspaper size={32} />
        </span>
        <div>
          <h1>PDF Blog</h1>
          <p className="lead">Free PDF guides, tutorials, and productivity tips. Learn how to convert, compress, edit, and organize PDFs with PDF Kigali.</p>
        </div>
      </div>

      <section className="blog-categories">
        <div className="container">
          <h2>Browse by Category</h2>
          <div className="category-grid">
            {blogPosts.categories.map((cat) => {
              const info = CATEGORY_INFO[cat] || { title: cat, description: '', icon: FileText }
              const Icon = info.icon
              const catPosts = Object.values(blogPosts.posts).filter(p => p.category === cat)
              return (
                <a key={cat} href={`/blog/${cat}`} className="category-card">
                  <div className="category-icon"><Icon size={24} /></div>
                  <div>
                    <h3>{info.title}</h3>
                    <p>{info.description}</p>
                    <span className="post-count">{catPosts.length} articles</span>
                  </div>
                  <ArrowRight size={16} />
                </a>
              )
            })}
          </div>
        </div>
      </section>

      <section className="recent-posts">
        <div className="container">
          <h2>Recent Articles</h2>
          <div className="posts-grid">
            {recentPosts.map((post) => (
              <article key={post.slug} className="post-card">
                <div className="post-meta">
                  <span className="post-category">{post.category}</span>
                  <span className="post-date">{post.lastmod.split('T')[0]}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <Link to={post.path} className="post-link">
                  Read Article <ArrowRight size={16} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="blog-cta">
        <div className="container">
          <h2>Start Working with PDFs</h2>
          <p>Explore our free PDF tools to put these guides into practice.</p>
          <div className="cta-buttons">
            <Link to="/merge-pdf" className="btn primary">Merge PDFs</Link>
            <Link to="/compress-pdf" className="btn secondary">Compress PDF</Link>
            <Link to="/pdf-to-word" className="btn secondary">PDF to Word</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
