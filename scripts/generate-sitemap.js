import fs from 'fs'
import path from 'path'

const BASE_URL = 'https://pdfkigali.netlify.app'
const OUTPUT_DIR = 'dist'
const OUTPUT_FILE = 'sitemap.xml'

const PSEO_PATHS_PATH = path.join('src', 'data', 'pseoPaths.json')

const staticRoutes = [
  { path: '', changefreq: 'weekly', priority: 1.0 },
  { path: '/about', changefreq: 'monthly', priority: 0.8 },
  { path: '/privacy', changefreq: 'yearly', priority: 0.5 },
  { path: '/terms', changefreq: 'yearly', priority: 0.5 },

  // Core PDF Tools
  { path: '/pdf-to-word', changefreq: 'weekly', priority: 0.9 },
  { path: '/word-to-pdf', changefreq: 'weekly', priority: 0.9 },
  { path: '/jpg-to-pdf', changefreq: 'weekly', priority: 0.9 },
  { path: '/compress-pdf', changefreq: 'weekly', priority: 0.9 },
  { path: '/merge-pdf', changefreq: 'weekly', priority: 0.9 },
  { path: '/split-pdf', changefreq: 'weekly', priority: 0.9 },
  { path: '/rotate-pdf-pages', changefreq: 'monthly', priority: 0.8 },
  { path: '/delete-pdf-pages', changefreq: 'monthly', priority: 0.8 },
  { path: '/extract-pdf-pages', changefreq: 'monthly', priority: 0.8 },
  { path: '/reorder-pdf-pages', changefreq: 'monthly', priority: 0.8 },

  // Advanced Tools
  { path: '/annotate-pdf', changefreq: 'monthly', priority: 0.8 },
  { path: '/fill-pdf-form', changefreq: 'monthly', priority: 0.8 },
  { path: '/sign-pdf', changefreq: 'monthly', priority: 0.8 },
  { path: '/protect-pdf', changefreq: 'monthly', priority: 0.8 },
  { path: '/unlock-pdf', changefreq: 'monthly', priority: 0.8 },
  { path: '/translate-pdf', changefreq: 'weekly', priority: 0.9 },

  // Programmatic SEO pages for tool variations
  { path: '/tools/pdf-to-word', changefreq: 'monthly', priority: 0.7 },
  { path: '/tools/word-to-pdf', changefreq: 'monthly', priority: 0.7 },
  { path: '/tools/jpg-to-pdf', changefreq: 'monthly', priority: 0.7 },
  { path: '/tools/compress-pdf', changefreq: 'monthly', priority: 0.7 },
  { path: '/tools/merge-pdf', changefreq: 'monthly', priority: 0.7 },
  { path: '/tools/split-pdf', changefreq: 'monthly', priority: 0.7 },
  { path: '/tools/rotate-pdf', changefreq: 'monthly', priority: 0.7 },
  { path: '/tools/delete-pdf-pages', changefreq: 'monthly', priority: 0.7 },
  { path: '/tools/extract-pdf-pages', changefreq: 'monthly', priority: 0.7 },
  { path: '/tools/reorder-pdf-pages', changefreq: 'monthly', priority: 0.7 },
  { path: '/tools/annotate-pdf', changefreq: 'monthly', priority: 0.7 },
  { path: '/tools/fill-pdf-form', changefreq: 'monthly', priority: 0.7 },
  { path: '/tools/sign-pdf', changefreq: 'monthly', priority: 0.7 },
  { path: '/tools/protect-pdf', changefreq: 'monthly', priority: 0.7 },
  { path: '/tools/unlock-pdf', changefreq: 'monthly', priority: 0.7 },
  { path: '/tools/translate-pdf', changefreq: 'monthly', priority: 0.7 },

  // Comparison pages (pSEO)
  { path: '/compare/pdf-kigali-vs-pdf-gear', changefreq: 'monthly', priority: 0.8 },
  { path: '/compare/pdf-kigali-vs-smallpdf', changefreq: 'monthly', priority: 0.8 },
  { path: '/compare/pdf-kigali-vs-ilovepdf', changefreq: 'monthly', priority: 0.8 },
  { path: '/compare/pdf-kigali-vs-adobe-acrobat', changefreq: 'monthly', priority: 0.8 },
  { path: '/compare/pdf-kigali-vs-pdf24', changefreq: 'monthly', priority: 0.7 },

  // Use case pages (pSEO)
  { path: '/use-cases/merge-multiple-pdfs', changefreq: 'monthly', priority: 0.7 },
  { path: '/use-cases/compress-pdf-for-email', changefreq: 'monthly', priority: 0.7 },
  { path: '/use-cases/convert-pdf-to-word-for-editing', changefreq: 'monthly', priority: 0.7 },
  { path: '/use-cases/sign-pdf-documents-online', changefreq: 'monthly', priority: 0.7 },
  { path: '/use-cases/translate-pdf-documents', changefreq: 'monthly', priority: 0.7 },
  { path: '/use-cases/protect-pdf-with-password', changefreq: 'monthly', priority: 0.7 },
  { path: '/use-cases/split-large-pdf-files', changefreq: 'monthly', priority: 0.7 },
  { path: '/use-cases/convert-jpg-to-pdf', changefreq: 'monthly', priority: 0.7 },

  // Feature pages (pSEO)
  { path: '/features/batch-pdf-processing', changefreq: 'monthly', priority: 0.7 },
  { path: '/features/offline-pdf-tools', changefreq: 'monthly', priority: 0.7 },
  { path: '/features/privacy-first-pdf-processing', changefreq: 'monthly', priority: 0.7 },
  { path: '/features/no-signup-pdf-tools', changefreq: 'monthly', priority: 0.7 },
]

let pseoRoutes = []
try {
  const pseoPaths = JSON.parse(fs.readFileSync(PSEO_PATHS_PATH, 'utf8'))
  pseoRoutes = Object.values(pseoPaths).map(({ path: p, changefreq = 'monthly' }) => ({
    path: p,
    changefreq,
    priority: 0.6,
  }))
} catch (err) {
  console.warn('Could not read pseoPaths.json, skipping pSEO sitemap entries:', err.message)
}

const routes = [...staticRoutes, ...pseoRoutes]

function generateSitemap() {
  const today = new Date().toISOString().split('T')[0]

  const urlEntries = routes.map(({ path: p, changefreq, priority }) => `  <url>
    <loc>${BASE_URL}${p}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`).join('\n')

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlEntries}
</urlset>`

  const outputPath = path.join(OUTPUT_DIR, OUTPUT_FILE)
  fs.writeFileSync(outputPath, sitemap)
  console.log(`Sitemap generated at ${outputPath} with ${routes.length} URLs (${staticRoutes.length} static + ${pseoRoutes.length} pSEO)`)
}

generateSitemap()
