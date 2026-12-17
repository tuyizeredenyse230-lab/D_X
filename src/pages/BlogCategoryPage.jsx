import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { FileText, Newspaper, ArrowRight, ArrowLeft, Home, Clock } from 'lucide-react'
import { Link, useLocation, useParams } from 'react-router-dom'
import blogPosts from '../data/blogPosts.json'

const BASE_URL = 'https://pdfkigali.netlify.app'

const CATEGORY_INFO = {
  'how-to': { title: 'How-To Guides', description: 'Step-by-step tutorials for PDF tasks', icon: FileText },
  'product-updates': { title: 'Product Updates', description: 'Latest news and features from PDF Kigali', icon: Newspaper },
  'compare': { title: 'Comparisons', description: 'PDF Kigali vs other PDF tools', icon: FileText },
  'explainers': { title: 'Explainers', description: 'Learn about PDF formats and features', icon: Clock },
  'business-guides': { title: 'Business Guides', description: 'PDF solutions for business workflows', icon: FileText },
  'templates': { title: 'Templates', description: 'Free document templates and guides', icon: FileText },
  'help-center': { title: 'Help Center', description: 'Troubleshooting and support articles', icon: FileText },
  'general': { title: 'General', description: 'General PDF topics and news', icon: Newspaper },
}

function getLangFromPath(pathname) {
  const segments = pathname.split('/').filter(Boolean)
  return segments[0] === 'blog' ? 'en' : segments[0]
}

export default function BlogCategoryPage() {
  const { t } = useTranslation()
  const { category } = useParams()
  const { pathname } = useLocation()
  const lang = getLangFromPath(pathname)
  const info = CATEGORY_INFO[category] || { title: category, description: '', icon: FileText }
  const Icon = info.icon

  const allPosts = Object.values(blogPosts.posts)
  const categoryPosts = allPosts.filter(p => p.category === category && (p.language === lang || lang === 'en'))

  useEffect(() => {
    document.title = `${info.title} | PDF Kigali Blog`
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', `${info.description} Browse ${info.title.toLowerCase()} articles from PDF Kigali.`)
  }, [category, info.title, info.description])

  return (
    <main className="tool-page blog-category-page">
      <div className="breadcrumb">
        <Link to="/"><Home size={14} /> {t('toolShell.breadcrumbHome')}</Link>
        <span className="separator"><ArrowRight size={14} /></span>
        <Link to="/blog">Blog</Link>
        <span className="separator"><ArrowRight size={14} /></span>
        <span>{info.title}</span>
      </div>
      <div className="tool-page-header">
        <span className="tool-page-icon" style={{ '--tool-accent': '#7c3aed' }}>
          <Icon size={32} />
        </span>
        <div>
          <h1>{info.title}</h1>
          <p className="lead">{info.description}</p>
        </div>
      </div>

      <section className="category-posts">
        <div className="container">
          <h2>Articles in {info.title}</h2>
          {categoryPosts.length === 0 ? (
            <p className="no-posts">No articles found in this category.</p>
          ) : (
            <div className="posts-list">
              {categoryPosts.map((post) => (
                <article key={post.slug} className="post-item">
                  <div className="post-item-content">
                    <span className="post-date">{post.lastmod.split('T')[0]}</span>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                  </div>
                  <Link to={post.path} className="post-item-link">
                    Read Article <ArrowRight size={16} />
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="blog-cta">
        <div className="container">
          <h2>Start Working with PDFs</h2>
          <p>Explore our free PDF tools to put these guides into practice.</p>
          <div className="cta-buttons">
            <Link to="/merge-pdf" className="btn primary">Merge PDFs</Link>
            <Link to="/compress-pdf" className="btn secondary">Compress PDF</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
