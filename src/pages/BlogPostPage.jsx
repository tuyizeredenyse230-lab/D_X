import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { FileText, Newspaper, ArrowRight, ArrowLeft, Home, Clock, Share2, Tag } from 'lucide-react'
import { Link, useLocation, useParams } from 'react-router-dom'
import blogPosts from '../data/blogPosts.json'

const BASE_URL = 'https://pdfkigali.netlify.app'

function getLangFromPath(pathname) {
  const segments = pathname.split('/').filter(Boolean)
  return segments[0] === 'blog' ? 'en' : segments[0]
}

export default function BlogPostPage() {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const params = useParams()
  const lang = getLangFromPath(pathname)

  // Build the full path from params
  const pathSegments = []
  if (params.category) pathSegments.push(params.category)
  if (params.post) pathSegments.push(params.post)
  const postPath = `/blog/${pathSegments.join('/')}`

  // Try to find the post
  const post = blogPosts.posts[pathSegments[pathSegments.length - 1]] ||
    Object.values(blogPosts.posts).find(p => p.path === postPath)

  if (!post) {
    return (
      <main className="tool-page info-page coming-soon-page">
        <div className="coming-soon-card">
          <span className="coming-soon-icon" aria-hidden="true">
            <FileText size={25} />
          </span>
          <p className="eyebrow">Article Not Found</p>
          <h1>We couldn't find this article.</h1>
          <p>The article may have moved or the address may be incorrect.</p>
          <Link className="primary-button coming-soon-home" to="/blog">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Blog
          </Link>
        </div>
      </main>
    )
  }

  useEffect(() => {
    document.title = `${post.title} | PDF Kigali Blog`
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', post.excerpt)
    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) canonical.setAttribute('href', `${BASE_URL}${post.path}`)
  }, [post])

  return (
    <main className="tool-page blog-post-page">
      <div className="breadcrumb">
        <Link to="/"><Home size={14} /> {t('toolShell.breadcrumbHome')}</Link>
        <span className="separator"><ArrowRight size={14} /></span>
        <Link to="/blog">Blog</Link>
        <span className="separator"><ArrowRight size={14} /></span>
        <Link to={`/blog/${post.category}`}>{post.category}</Link>
        <span className="separator"><ArrowRight size={14} /></span>
        <span>{post.title}</span>
      </div>

      <article className="blog-post-article">
        <header className="post-header">
          <div className="post-meta">
            <span className="post-category">{post.category}</span>
            <span className="post-date">{post.lastmod.split('T')[0]}</span>
            <span className="post-read-time">5 min read</span>
          </div>
          <h1>{post.title}</h1>
          <p className="post-excerpt">{post.excerpt}</p>
        </header>

        <div className="post-content">
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>

        <footer className="post-footer">
          <div className="post-tags">
            <Tag size={16} />
            <span>{post.category}</span>
            <Tag size={16} />
            <span>PDF Tools</span>
            <Tag size={16} />
            <span>PDF Tutorial</span>
          </div>
          <div className="post-share">
            <Share2 size={20} />
            <span>Share this article</span>
          </div>
        </footer>
      </article>

      <section className="related-posts">
        <div className="container">
          <h2>Related Articles</h2>
          <div className="related-grid">
            {Object.values(blogPosts.posts)
              .filter(p => p.category === post.category && p.slug !== post.slug)
              .slice(0, 3)
              .map((related) => (
                <article key={related.slug} className="related-post">
                  <h3>{related.title}</h3>
                  <p>{related.excerpt}</p>
                  <Link to={related.path} className="related-link">
                    Read <ArrowRight size={16} />
                  </Link>
                </article>
              ))}
          </div>
        </div>
      </section>

      <section className="blog-cta">
        <div className="container">
          <h2>Try PDF Kigali Tools</h2>
          <p>Apply what you learned with our free PDF tools.</p>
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
