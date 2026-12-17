import fs from 'fs'
import path from 'path'

const CSV_PATH = '/tmp/attachments/workspace_5fd483a0-0162-4593-9d84-d1cbef969a47/e7a05b80-7cb3-4d8f-b777-ffdde6830df0/32a7051a-4249-4ee7-82f0-73864c88d7ae/970bab18-c06c-4ed7-9d6f-cdf490138e8e.csv'
const OUTPUT_DIR = path.join('src', 'data')

const today = new Date().toISOString().split('T')[0]

function parseCsvLine(line) {
  const fields = []
  let current = ''
  let inQuotes = false
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    if (inQuotes) {
      if (ch === '"') {
        if (i + 1 < line.length && line[i + 1] === '"') {
          current += '"'
          i++
        } else {
          inQuotes = false
        }
      } else {
        current += ch
      }
    } else {
      if (ch === '"') {
        inQuotes = true
      } else if (ch === ',') {
        fields.push(current)
        current = ''
      } else {
        current += ch
      }
    }
  }
  fields.push(current)
  return fields
}

function slugToTitle(slug) {
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

function getBlogCategory(slug) {
  const s = slug.toLowerCase()
  if (/how-to|guide|tips|ways|steps/.test(s)) return 'how-to'
  if (/product|update|release|new|sells|apryse/.test(s)) return 'product-updates'
  if (/compare|vs|versus|alternative/.test(s)) return 'compare'
  if (/explain|what|why|understanding|differences/.test(s)) return 'explainers'
  if (/business|realtor|invoice|sales|contract|realtor/.test(s)) return 'business-guides'
  if (/template/.test(s)) return 'templates'
  if (/help|faq|issue|wont|problem|fix|error/.test(s)) return 'help-center'
  if (/pdf-24|smallpdf/.test(s)) return 'general'
  return 'general'
}

function getBlogExcerpt(slug) {
  const title = slugToTitle(slug)
  const excerpts = {
    'how-to-annotate-a-pdf-on-windows-three-easy-ways': 'Learn how to annotate PDFs on Windows with three simple methods. Add comments, highlights, and notes to your documents.',
    'convert-pdf-csv-quickbooks-5-simple-steps': 'Convert PDF files to CSV for QuickBooks in 5 simple steps. Import your financial data easily.',
    'csv-vs-pdf-understanding-the-differences': 'Understand the key differences between CSV and PDF formats. When to use each for your business needs.',
    'fix-image-issues-printing-word-documents-pdf': 'Fix common image issues when printing Word documents to PDF. Solve resolution and formatting problems.',
    'esign-for-realtors': 'Electronic signatures for realtors. Close deals faster with legally binding e-signatures on real estate documents.',
    'late-invoice-payment': 'Handling late invoice payments. Professional templates and strategies for getting paid on time.',
    'sales-process-optimization': 'Optimize your sales process with digital document tools. Close more deals with streamlined workflows.',
    'close-deals-faster-with-esign': 'Close deals faster with electronic signatures. Speed up your signing workflow today.',
    'realtor-confidentiality': 'Realtor confidentiality agreements. Protect sensitive client information with secure PDF documents.',
    'word-to-excel-converter': 'Convert Word documents to Excel spreadsheets. Transform your documents into editable data tables.',
    'compress-word': 'Compress Word documents to reduce file size. Share your DOCX files more easily.',
    'convert-image-to-jpg': 'Convert images to JPG format. Quick and easy image conversion online.',
    'convert-excel-to-word': 'Convert Excel spreadsheets to Word documents. Transform your data into formatted documents.',
    'compress-ppt': 'Compress PowerPoint presentations. Reduce file size for easier sharing.',
    'word-to-jpg': 'Convert Word documents to JPG images. Turn your text into images.',
    'convert-jpg-to-word': 'Convert JPG images to Word documents. Extract text from images.',
    'merge-jpg': 'Merge JPG images into a single file. Combine multiple photos into one document.',
    'why-wont-my-pdf-open': 'Troubleshooting why your PDF wont open. Common issues and solutions.',
    'convert-jpg-to-excel': 'Convert JPG images to Excel spreadsheets. Extract table data from images.',
    'jpg-size-reducer': 'Reduce JPG file size. Compress your images for web and email.',
    'docx-to-pdf': 'Convert DOCX to PDF. Turn Word documents into PDF files.',
    'convert-jpeg-to-jpg': 'Convert JPEG to JPG format. Simple image conversion.',
    'convert-ppt-to-jpg': 'Convert PowerPoint to JPG images. Turn slides into images.',
    'forgot-pdf-password': 'Forgot your PDF password? Learn how to recover access to protected files.',
    'how-to-search-a-pdf': 'How to search text in a PDF document. Find keywords quickly.',
    'print-ready-pdfs-friendly-guide-adjusting-margins': 'Create print-ready PDFs. A friendly guide to adjusting margins for professional printing.',
    'strikethrough-text-pdf-simple-guide': 'Add strikethrough text to PDFs. A simple guide to text formatting.',
    'png-to-word': 'Convert PNG images to Word documents. Extract text from PNG files.',
    'pdf-to-png': 'Convert PDF to PNG images. Turn PDF pages into PNG files.',
  }
  return excerpts[slug] || `Read about ${title} and discover PDF productivity tips from PDF Kigali.`
}

function getBlogContent(slug) {
  const title = slugToTitle(slug)
  return `<p>Discover everything you need to know about ${title}. PDF Kigali provides comprehensive guides, tips, and tutorials for working with PDF documents.</p><p>Our step-by-step instructions help you master PDF processing, from basic conversions to advanced editing techniques.</p>`
}

function main() {
  const raw = fs.readFileSync(CSV_PATH, 'utf8')
  const lines = raw.split('\n').filter((l) => l.trim().length > 0)

  const blogPosts = {}
  const blogCategories = new Set()
  const templateItems = {}
  const templateCategories = new Set()
  const templateSubcategories = new Set()

  for (let i = 1; i < lines.length; i++) {
    const fields = parseCsvLine(lines[i])
    if (fields.length < 3) continue
    const [url, language, rawPath, lastmod, changefreq] = fields
    const pathValue = rawPath || '/'
    if (!pathValue) continue

    // Blog posts: /blog/<slug> or /<lang>/blog/<slug>
    const blogMatch = pathValue.match(/^(?:\/[a-z-]+)?\/blog\/(.+)$/)
    if (blogMatch) {
      const slug = blogMatch[1]
      const isCategory = ['how-to', 'product-updates', 'compare', 'explainers', 'business-guides', 'templates', 'help-center', 'general', 'pdf-24'].includes(slug)
      if (!isCategory && slug) {
        const category = getBlogCategory(slug)
        blogCategories.add(category)
        blogPosts[slug] = {
          slug,
          title: slugToTitle(slug),
          path: pathValue,
          category,
          language: language || 'en',
          lastmod: lastmod || today,
          excerpt: getBlogExcerpt(slug),
          content: getBlogContent(slug),
        }
      }
      continue
    }

    // Templates: /templates/<cat>/<sub>/... or /<lang>/templates/<cat>/<sub>/...
    const templateMatch = pathValue.match(/^(?:\/[a-z-]+)?\/templates\/(.+)$/)
    if (templateMatch) {
      const templatePath = templateMatch[1]
      const parts = templatePath.split('/')
      if (parts.length >= 2) {
        const cat = parts[0]
        const sub = parts[1]
        const rest = parts.slice(2)
        templateCategories.add(cat)
        if (rest.length >= 1) {
          templateSubcategories.add(`${cat}/${sub}`)
        }
        // Individual template items have 3+ parts after cat/sub (i.e., /templates/cat/sub/item/...)
        // or are at the deepest level with template-like names
        if (rest.length >= 1) {
          const itemPath = rest.join('/')
          const itemName = rest[rest.length - 1]
          templateItems[templatePath] = {
            path: templatePath,
            category: cat,
            subcategory: sub,
            item: itemPath,
            itemName,
            title: slugToTitle(itemName.replace('-template', '')),
            language: language || 'en',
            lastmod: lastmod || today,
            depth: parts.length,
          }
        }
      }
      continue
    }
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true })

  const blogData = {
    posts: blogPosts,
    categories: Array.from(blogCategories).sort(),
    postCount: Object.keys(blogPosts).length,
  }
  fs.writeFileSync(path.join(OUTPUT_DIR, 'blogPosts.json'), JSON.stringify(blogData, null, 2))

  // Separate individual template items (deepest level) from category pages
  const individualTemplates = {}
  const templateCategoryPages = {}
  for (const [pathKey, item] of Object.entries(templateItems)) {
    if (item.depth >= 4) {
      // /templates/cat/sub/item/deeper - individual template
      individualTemplates[pathKey] = item
    } else {
      // /templates/cat/sub - category or subcategory page
      templateCategoryPages[pathKey] = item
    }
  }

  const templateData = {
    items: individualTemplates,
    categories: Array.from(templateCategories).sort(),
    subcategories: Array.from(templateSubcategories).sort(),
    categoryPages: templateCategoryPages,
    itemCount: Object.keys(individualTemplates).length,
    categoryPageCount: Object.keys(templateCategoryPages).length,
  }
  fs.writeFileSync(path.join(OUTPUT_DIR, 'templates.json'), JSON.stringify(templateData, null, 2))

  console.log(`Blog: ${Object.keys(blogPosts).length} posts, ${blogCategories.size} categories`)
  console.log(`Templates: ${Object.keys(individualTemplates).length} items, ${templateCategories.size} categories, ${templateSubcategories.size} subcategories, ${Object.keys(templateCategoryPages).length} category pages`)
}

main()
