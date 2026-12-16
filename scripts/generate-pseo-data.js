import fs from 'fs'
import path from 'path'

const CSV_PATH = '/tmp/attachments/workspace_5fd483a0-0162-4593-9d84-d1cbef969a47/e7a05b80-7cb3-4d8f-b777-ffdde6830df0/32a7051a-4249-4ee7-82f0-73864c88d7ae/970bab18-c06c-4ed7-9d6f-cdf490138e8e.csv'
const OUTPUT_PATH = path.join('src', 'data', 'pseoPaths.json')

const LANGUAGE_CODES = new Set([
  'ar', 'cn', 'da', 'de', 'en', 'es', 'fr', 'hi', 'id', 'it', 'jp', 'kr',
  'ms-MY', 'nb', 'nl', 'pl', 'pt', 'ru', 'sv', 'th', 'tr', 'uk', 'vi', 'zh-TW',
])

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

function main() {
  const raw = fs.readFileSync(CSV_PATH, 'utf8')
  const lines = raw.split('\n').filter((l) => l.trim().length > 0)
  const header = lines[0]
  if (!header.includes('URL')) {
    throw new Error('Unexpected CSV header: ' + header)
  }

  const paths = {}
  let count = 0
  for (let i = 1; i < lines.length; i++) {
    const fields = parseCsvLine(lines[i])
    if (fields.length < 3) continue
    const [url, language, rawPath, lastmod, changefreq] = fields
    const pathValue = rawPath || '/'
    if (!pathValue) continue

    // Keep the most complete metadata per path (prefer rows with lastmod/changefreq)
    const existing = paths[pathValue]
    const hasMeta = Boolean(lastmod && changefreq)
    if (!existing || (hasMeta && (!existing.lastmod || !existing.changefreq))) {
      paths[pathValue] = {
        path: pathValue,
        language: language || 'en',
        lastmod: lastmod || today,
        changefreq: changefreq || 'monthly',
        url: url || `https://pdfkigali.netlify.app${pathValue}`,
      }
    }
    count++
  }

  const uniquePaths = Object.keys(paths).length
  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true })
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(paths, null, 2))
  console.log(`Processed ${count} CSV rows -> ${uniquePaths} unique paths`)
  console.log(`Written to ${OUTPUT_PATH}`)
}

main()
