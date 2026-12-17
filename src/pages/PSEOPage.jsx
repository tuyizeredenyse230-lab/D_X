import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { Home, FileText, Newspaper, Archive, ArrowRight, ArrowLeft, Shield, Zap, FileDown, FileInput, Image, Combine, Scissors, Minimize2, RotateCw, Eraser, Copy, GripVertical, FilePenLine, PenLine, ClipboardList, Languages, ShieldCheck, LockKeyholeOpen, Signature, Stamp, Crop, Hash, PenTool, Wrench, Files, FilePlus2, TableProperties, Presentation, TextSearch, Type, FileCode, ScanText, BookOpen, Globe, Users, CloudOff, Download, Cloud, Mail, CircleHelp, CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import pseoPaths from '../data/pseoPaths.json'

const BASE_URL = 'https://pdfkigali.netlify.app'

const TOOL_NAMES = {
  'pdf-converter': 'PDF Converter',
  'pdf-to-word': 'PDF to Word',
  'word-to-pdf': 'Word to PDF',
  'jpg-to-pdf': 'JPG to PDF',
  'png-to-pdf': 'PNG to PDF',
  'webp-to-pdf': 'WEBP to PDF',
  'heic-to-pdf': 'HEIC to PDF',
  'bmp-to-pdf': 'BMP to PDF',
  'tiff-to-pdf': 'TIFF to PDF',
  'gif-to-pdf': 'GIF to PDF',
  'txt-to-pdf': 'TXT to PDF',
  'rtf-to-pdf': 'RTF to PDF',
  'odt-to-pdf': 'ODT to PDF',
  'ods-to-pdf': 'ODS to PDF',
  'odp-to-pdf': 'ODP to PDF',
  'ppt-to-pdf': 'PPT to PDF',
  'excel-to-pdf': 'Excel to PDF',
  'csv-to-pdf': 'CSV to PDF',
  'epub-to-pdf': 'EPUB to PDF',
  'html-to-pdf': 'HTML to PDF',
  'image-pdf': 'Image to PDF',
  'pages-to-pdf': 'Pages to PDF',
  'hwp-to-pdf': 'HWP to PDF',
  'merge-pdf': 'Merge PDF',
  'split-pdf': 'Split PDF',
  'compress-pdf': 'Compress PDF',
  'rotate-pdf': 'Rotate PDF',
  'protect-pdf': 'Protect PDF',
  'unlock-pdf': 'Unlock PDF',
  'sign-pdf': 'Sign PDF',
  'translate-pdf': 'Translate PDF',
  'edit-pdf': 'Edit PDF',
  'annotate-pdf': 'Annotate PDF',
  'fill-pdf-form': 'Fill PDF Form',
  'delete-pdf-pages': 'Delete PDF Pages',
  'extract-pdf-pages': 'Extract PDF Pages',
  'reorder-pdf-pages': 'Reorder PDF Pages',
  'organize-pdf': 'Organize PDF',
  'watermark-pdf': 'Watermark PDF',
  'redact-pdf': 'Redact PDF',
  'flatten-pdf': 'Flatten PDF',
  'repair-pdf': 'Repair PDF',
  'optimize-pdf': 'Optimize PDF',
  'pdf-ocr': 'PDF OCR',
  'pdf-reader': 'PDF Reader',
  'pdf-summarizer': 'PDF Summarizer',
  'pdf-scanner': 'PDF Scanner',
  'pdf-statistics': 'PDF Statistics',
  'chat-pdf': 'Chat PDF',
  'ai-pdf': 'AI PDF',
  'question-generator': 'PDF Question Generator',
  'zip-to-pdf': 'ZIP to PDF',
  'pdf-to-zip': 'PDF to ZIP',
  'accessible-pdf': 'Accessible PDF',
  'add-page-numbers-to-pdf': 'Add Page Numbers to PDF',
  'crop-pdf': 'Crop PDF',
  'pdf-to-jpg': 'PDF to JPG',
  'pdf-to-png': 'PDF to PNG',
  'pdf-to-ppt': 'PDF to PowerPoint',
  'pdf-to-excel': 'PDF to Excel',
  'pdf-button': 'PDF Button',
  'pdf-form-filler': 'PDF Form Filler',
  'pdf-image': 'PDF Image',
  'pdf-annotator': 'PDF Annotator',
  'delete-pages-from-pdf': 'Delete Pages from PDF',
  'zip-to-pdf': 'ZIP to PDF',
}

const TOOL_DESCRIPTIONS = {
  'pdf-converter': 'Convert PDF files to and from Word, JPG, Excel, PowerPoint, and other formats. Free online PDF conversion with no installation required.',
  'pdf-to-word': 'Convert PDF documents to editable Microsoft Word (.docx) files. Extract text, tables, and formatting while preserving your document layout.',
  'word-to-pdf': 'Convert Microsoft Word documents to PDF files. Preserve formatting, fonts, and layout when converting DOCX to PDF online.',
  'jpg-to-pdf': 'Convert JPG images to PDF documents. Combine multiple photos into a single PDF with customizable page size and fit options.',
  'png-to-pdf': 'Convert PNG images to PDF documents. Turn screenshots and graphics into professional PDF files online.',
  'webp-to-pdf': 'Convert WEBP images to PDF files. Process WebP images into PDF documents with quality control.',
  'heic-to-pdf': 'Convert HEIC photos to PDF. Transform iPhone HEIC images into shareable PDF documents.',
  'bmp-to-pdf': 'Convert BMP images to PDF documents. Turn bitmap images into PDF files online.',
  'tiff-to-pdf': 'Convert TIFF images to PDF files. Process multi-page TIFF images into PDF documents.',
  'gif-to-pdf': 'Convert GIF images to PDF documents. Turn animated and static GIFs into PDF files.',
  'txt-to-pdf': 'Convert TXT text files to PDF documents. Turn plain text into formatted PDF files.',
  'rtf-to-pdf': 'Convert RTF documents to PDF files. Transform rich text format into PDF documents.',
  'odt-to-pdf': 'Convert ODT files to PDF. Turn OpenDocument text files into PDF documents online.',
  'ods-to-pdf': 'Convert ODS spreadsheets to PDF. Turn OpenDocument spreadsheets into PDF files.',
  'odp-to-pdf': 'Convert ODP presentations to PDF. Turn OpenDocument presentations into PDF documents.',
  'ppt-to-pdf': 'Convert PowerPoint presentations to PDF. Transform PPT/PPTX files into PDF documents.',
  'excel-to-pdf': 'Convert Excel spreadsheets to PDF. Turn XLS/XLSX files into PDF documents with preserved formatting.',
  'csv-to-pdf': 'Convert CSV files to PDF documents. Turn comma-separated values into formatted PDF tables.',
  'epub-to-pdf': 'Convert EPUB ebooks to PDF. Turn electronic publications into PDF documents.',
  'html-to-pdf': 'Convert HTML files to PDF. Turn web pages and HTML documents into PDF files.',
  'image-pdf': 'Convert images to PDF. Combine JPG, PNG, and other images into a single PDF document.',
  'pages-to-pdf': 'Convert Pages documents to PDF. Turn Apple Pages files into PDF documents online.',
  'hwp-to-pdf': 'Convert HWP files to PDF. Turn Hangul Word Processor documents into PDF files.',
  'merge-pdf': 'Merge multiple PDF files into a single document. Combine invoices, reports, and scanned documents in seconds.',
  'split-pdf': 'Split PDF files into smaller documents. Divide by page ranges, equal groups, or extract individual pages.',
  'compress-pdf': 'Compress PDF files to reduce file size. Choose from multiple compression levels while maintaining readable quality.',
  'rotate-pdf': 'Rotate PDF pages to the correct orientation. Fix sideways or upside-down pages in your PDF documents.',
  'protect-pdf': 'Protect PDF files with passwords. Encrypt documents with AES-256 and set permission controls for printing and copying.',
  'unlock-pdf': 'Unlock password-protected PDF files. Remove restrictions and passwords from secured PDF documents.',
  'sign-pdf': 'Sign PDF documents online. Add electronic signatures, draw, type, or upload your signature image.',
  'translate-pdf': 'Translate PDF documents into 100+ languages. Use free browser-based translation APIs to create translated PDFs.',
  'edit-pdf': 'Edit PDF content online. Add text, annotations, highlights, and make changes to your PDF documents.',
  'annotate-pdf': 'Annotate PDF files. Add comments, highlights, underlines, and drawings to your PDF documents.',
  'fill-pdf-form': 'Fill PDF forms online. Complete interactive PDF forms and documents without printing or scanning.',
  'delete-pdf-pages': 'Delete pages from PDF documents. Remove unwanted pages and keep only what you need.',
  'extract-pdf-pages': 'Extract pages from PDF documents. Save specific pages as separate PDF files.',
  'reorder-pdf-pages': 'Reorder pages in PDF documents. Drag and drop pages to rearrange your PDF file order.',
  'organize-pdf': 'Organize PDF pages. Merge, split, rotate, delete, extract, and reorder pages in one place.',
  'watermark-pdf': 'Add watermarks to PDF documents. Insert text or image watermarks to brand and protect your files.',
  'redact-pdf': 'Redact sensitive information from PDFs. Permanently remove confidential text and images from your documents.',
  'flatten-pdf': 'Flatten PDF files. Merge all layers, annotations, and form fields into a single printable layer.',
  'repair-pdf': 'Repair corrupted PDF files. Fix damaged PDF documents and recover your data.',
  'optimize-pdf': 'Optimize PDF files for web and email. Reduce file size while maintaining quality for faster sharing.',
  'pdf-ocr': 'OCR PDF files. Extract text from scanned PDFs and images using optical character recognition.',
  'pdf-reader': 'Read PDF files online. View and navigate PDF documents in your browser without downloading.',
  'pdf-summarizer': 'Summarize PDF documents. Generate concise summaries of long PDF files using AI.',
  'pdf-scanner': 'Scan documents to PDF. Convert physical documents into digital PDF files using your camera.',
  'pdf-statistics': 'PDF statistics and analysis. View word count, page count, and document metrics for your PDF files.',
  'chat-pdf': 'Chat with PDF files. Ask questions about your PDF documents and get AI-powered answers.',
  'ai-pdf': 'AI PDF tools. Use artificial intelligence to process, summarize, and analyze your PDF documents.',
  'question-generator': 'PDF question generator. Generate quiz questions and study materials from your PDF documents.',
  'zip-to-pdf': 'Convert ZIP files to PDF. Extract and convert files from ZIP archives into PDF documents.',
  'pdf-to-zip': 'Convert PDF to ZIP. Package PDF files and related documents into ZIP archives.',
  'accessible-pdf': 'Create accessible PDF files. Make your PDF documents compliant with accessibility standards.',
  'add-page-numbers-to-pdf': 'Add page numbers to PDF documents. Insert page numbering to organize your PDF files.',
  'crop-pdf': 'Crop PDF pages. Trim margins and remove unwanted areas from your PDF document pages.',
  'pdf-to-jpg': 'Convert PDF to JPG images. Turn PDF pages into high-quality JPG images.',
  'pdf-to-png': 'Convert PDF to PNG images. Turn PDF pages into high-quality PNG images.',
  'pdf-to-ppt': 'Convert PDF to PowerPoint. Turn PDF documents into editable PowerPoint presentations.',
  'pdf-to-excel': 'Convert PDF to Excel. Turn PDF tables into editable Excel spreadsheets.',
  'pdf-button': 'PDF button and controls. Add interactive buttons and form controls to your PDF documents.',
  'pdf-form-filler': 'PDF form filler. Fill out and complete PDF forms online with ease.',
  'pdf-image': 'PDF image tools. Extract, add, and manage images in your PDF documents.',
  'pdf-annotator': 'PDF annotator. Mark up and comment on PDF documents with annotation tools.',
  'delete-pages-from-pdf': 'Delete pages from PDF. Remove specific pages from your PDF documents online.',
}

const TOOL_STEPS = {
  'merge-pdf': ['Upload the PDF files you want to combine', 'Arrange them in your preferred order by dragging', 'Click "Merge PDFs" to combine them', 'Download the merged PDF instantly'],
  'split-pdf': ['Upload the PDF you want to split', 'Choose split method (ranges, groups, or pages)', 'Configure your split settings', 'Download individual PDFs or a ZIP archive'],
  'compress-pdf': ['Upload your PDF document', 'Select compression level (Low/Medium/High)', 'Preview the estimated size reduction', 'Download the compressed PDF'],
  'rotate-pdf': ['Upload your PDF document', 'Select the pages you want to rotate', 'Choose rotation angle (90°, 180°, 270°)', 'Download the rotated PDF'],
  'protect-pdf': ['Upload your PDF file', 'Set a strong opening password', 'Choose permission restrictions (optional)', 'Download the encrypted PDF'],
  'unlock-pdf': ['Upload your password-protected PDF', 'Enter the password to unlock', 'Remove restrictions and protection', 'Download the unlocked PDF'],
  'sign-pdf': ['Upload the PDF you need to sign', 'Create your signature (draw, type, or upload)', 'Place the signature on the document', 'Download the signed PDF'],
  'translate-pdf': ['Upload your PDF document', 'Select source and target languages', 'Text is extracted and translated in browser', 'Download the translated PDF'],
  'edit-pdf': ['Upload your PDF document', 'Use the annotation tools to add text or drawings', 'Make your edits and changes', 'Download the edited PDF'],
  'annotate-pdf': ['Upload your PDF document', 'Select annotation tool (highlight, underline, comment)', 'Mark up the document as needed', 'Download the annotated PDF'],
  'fill-pdf-form': ['Upload your PDF form', 'Fill in the interactive form fields', 'Review your entries', 'Download the completed form'],
  'delete-pdf-pages': ['Upload your PDF document', 'Select the pages you want to delete', 'Confirm page removal', 'Download the PDF without deleted pages'],
  'extract-pdf-pages': ['Upload your PDF document', 'Select the pages you want to extract', 'Choose extraction options', 'Download extracted pages as PDF or ZIP'],
  'reorder-pdf-pages': ['Upload your PDF document', 'Drag pages to reorder them', 'Confirm the new page order', 'Download the reordered PDF'],
  'jpg-to-pdf': ['Upload your JPG images', 'Arrange images in desired order', 'Choose page size and fit mode', 'Download the combined PDF'],
  'pdf-to-word': ['Upload your PDF file', 'Click "Convert to Word"', 'Wait for text extraction to complete', 'Download the editable .docx file'],
  'word-to-pdf': ['Upload your Word document', 'Click "Convert to PDF"', 'Wait for conversion to complete', 'Download the PDF file'],
  'pdf-ocr': ['Upload your scanned PDF', 'Select the document language', 'Run OCR text recognition', 'Download the searchable PDF'],
  'watermark-pdf': ['Upload your PDF document', 'Add text or image watermark', 'Position and size the watermark', 'Download the watermarked PDF'],
  'organize-pdf': ['Upload your PDF files', 'Choose organize action (merge, split, rotate, etc.)', 'Configure your settings', 'Download the organized PDF'],
  'crop-pdf': ['Upload your PDF document', 'Select the area to crop', 'Adjust crop boundaries', 'Download the cropped PDF'],
  'add-page-numbers-to-pdf': ['Upload your PDF document', 'Choose page number position and format', 'Preview the numbering', 'Download the numbered PDF'],
  'pdf-to-jpg': ['Upload your PDF file', 'Select pages to convert', 'Choose image quality', 'Download JPG images'],
  'pdf-to-png': ['Upload your PDF file', 'Select pages to convert', 'Choose image quality', 'Download PNG images'],
  'pdf-to-ppt': ['Upload your PDF file', 'Click "Convert to PowerPoint"', 'Wait for conversion to complete', 'Download the PPTX file'],
  'pdf-to-excel': ['Upload your PDF file', 'Click "Convert to Excel"', 'Wait for table extraction', 'Download the XLSX file'],
  'html-to-pdf': ['Upload your HTML file or enter URL', 'Configure page size and margins', 'Convert HTML to PDF', 'Download the PDF file'],
  'image-pdf': ['Upload your images', 'Arrange images in order', 'Choose page settings', 'Download the combined PDF'],
  'pages-to-pdf': ['Upload your Pages document', 'Click "Convert to PDF"', 'Wait for conversion', 'Download the PDF file'],
  'hwp-to-pdf': ['Upload your HWP file', 'Click "Convert to PDF"', 'Wait for conversion', 'Download the PDF file'],
  'epub-to-pdf': ['Upload your EPUB file', 'Click "Convert to PDF"', 'Wait for conversion', 'Download the PDF file'],
  'csv-to-pdf': ['Upload your CSV file', 'Configure table formatting', 'Convert CSV to PDF', 'Download the PDF file'],
  'excel-to-pdf': ['Upload your Excel file', 'Click "Convert to PDF"', 'Wait for conversion', 'Download the PDF file'],
  'ppt-to-pdf': ['Upload your PowerPoint file', 'Click "Convert to PDF"', 'Wait for conversion', 'Download the PDF file'],
  'odt-to-pdf': ['Upload your ODT file', 'Click "Convert to PDF"', 'Wait for conversion', 'Download the PDF file'],
  'ods-to-pdf': ['Upload your ODS file', 'Click "Convert to PDF"', 'Wait for conversion', 'Download the PDF file'],
  'odp-to-pdf': ['Upload your ODP file', 'Click "Convert to PDF"', 'Wait for conversion', 'Download the PDF file'],
  'rtf-to-pdf': ['Upload your RTF file', 'Click "Convert to PDF"', 'Wait for conversion', 'Download the PDF file'],
  'txt-to-pdf': ['Upload your TXT file', 'Configure text formatting', 'Convert TXT to PDF', 'Download the PDF file'],
  'bmp-to-pdf': ['Upload your BMP image', 'Configure page settings', 'Convert BMP to PDF', 'Download the PDF file'],
  'tiff-to-pdf': ['Upload your TIFF image', 'Configure page settings', 'Convert TIFF to PDF', 'Download the PDF file'],
  'gif-to-pdf': ['Upload your GIF image', 'Configure page settings', 'Convert GIF to PDF', 'Download the PDF file'],
  'webp-to-pdf': ['Upload your WEBP image', 'Configure page settings', 'Convert WEBP to PDF', 'Download the PDF file'],
  'heic-to-pdf': ['Upload your HEIC image', 'Configure page settings', 'Convert HEIC to PDF', 'Download the PDF file'],
  'png-to-pdf': ['Upload your PNG images', 'Arrange images in order', 'Choose page settings', 'Download the combined PDF'],
  'zip-to-pdf': ['Upload your ZIP archive', 'Select files to convert', 'Convert to PDF', 'Download the PDF file'],
  'pdf-to-zip': ['Upload your PDF file', 'Package into ZIP archive', 'Download the ZIP file'],
  'accessible-pdf': ['Upload your PDF document', 'Run accessibility check', 'Fix accessibility issues', 'Download the accessible PDF'],
  'pdf-reader': ['Upload your PDF', 'View and navigate', 'Read document', 'Download or print'],
  'pdf-summarizer': ['Upload your PDF', 'Generate summary', 'Review summary', 'Download or copy'],
  'pdf-scanner': ['Scan your document', 'Convert to PDF', 'Review scan', 'Download PDF'],
  'pdf-statistics': ['Upload your PDF', 'View statistics', 'Analyze document', 'Export report'],
  'chat-pdf': ['Upload your PDF', 'Ask questions', 'Get AI answers', 'Download chat log'],
  'ai-pdf': ['Upload your PDF', 'Use AI tools', 'Process document', 'Download result'],
  'question-generator': ['Upload your PDF', 'Generate questions', 'Review quiz', 'Download questions'],
  'pdf-button': ['Upload your PDF', 'Add buttons', 'Configure controls', 'Download PDF'],
  'pdf-form-filler': ['Upload your form', 'Fill fields', 'Review', 'Download form'],
  'pdf-image': ['Upload your PDF', 'Manage images', 'Edit images', 'Download PDF'],
  'pdf-annotator': ['Upload your PDF', 'Add annotations', 'Review', 'Download PDF'],
  'delete-pages-from-pdf': ['Upload your PDF', 'Select pages', 'Delete pages', 'Download PDF'],
}

const TOOL_BENEFITS = {
  'merge-pdf': ['Combine unlimited PDF files in one operation', 'Preserves original page order and quality', 'Process locally - files never leave your browser', 'Free with no daily limits or file size restrictions'],
  'split-pdf': ['Multiple split methods for flexibility', 'Extract specific page ranges or individual pages', 'Split into equal page groups', 'Download all as convenient ZIP archive'],
  'compress-pdf': ['Three compression levels for different needs', 'Low: minimal quality loss, fast processing', 'High: maximum compression for small files', 'Local processing - no upload to servers'],
  'rotate-pdf': ['Fix sideways or upside-down pages', 'Rotate individual pages or all pages', '90°, 180°, and 270° rotation options', 'Process locally for privacy'],
  'protect-pdf': ['AES-256 encryption for strong security', 'Control printing, copying, editing permissions', 'Password processed locally - never logged', 'Works on any device with a browser'],
  'unlock-pdf': ['Remove passwords and restrictions from PDFs', 'Restore full editing and printing capabilities', 'Process locally - document stays private', 'No software installation required'],
  'sign-pdf': ['Three signature methods: draw, type, upload', 'Add signing date automatically', 'Multiple signatures per document', 'Free alternative to DocuSign for simple signing'],
  'translate-pdf': ['Supports 100+ languages', 'Uses free translation APIs (MyMemory, LibreTranslate)', 'Preserves page structure and order', 'Original PDF never uploaded'],
  'edit-pdf': ['Add, edit, and delete text in PDFs', 'Modify images and objects', 'Preserve document formatting', 'Local processing for privacy'],
  'annotate-pdf': ['Highlight, underline, and strikethrough text', 'Add comments and sticky notes', 'Draw freehand annotations', 'Process locally for privacy'],
  'fill-pdf-form': ['Complete interactive PDF forms', 'No printing or scanning required', 'Save filled forms as PDF', 'Works on any device'],
  'delete-pdf-pages': ['Remove unwanted pages quickly', 'Keep only the pages you need', 'Process locally for privacy', 'Free with no limits'],
  'extract-pdf-pages': ['Save specific pages as separate files', 'Extract page ranges or individual pages', 'Download as ZIP archive', 'Local processing for privacy'],
  'reorder-pdf-pages': ['Drag and drop to rearrange pages', 'Custom page ordering', 'Process multiple pages at once', 'Local processing for privacy'],
  'organize-pdf': ['All organization tools in one place', 'Merge, split, rotate, delete, extract', 'Process locally for privacy', 'Free with no daily limits'],
  'watermark-pdf': ['Add text or image watermarks', 'Position watermarks anywhere', 'Batch process multiple files', 'Protect document ownership'],
  'redact-pdf': ['Permanently remove sensitive content', 'Redact text and images', 'Process locally - no uploads', 'GDPR/CCPA compliant'],
  'flatten-pdf': ['Merge all layers into one printable layer', 'Remove editability for final documents', 'Reduce file complexity', 'Process locally for privacy'],
  'repair-pdf': ['Fix corrupted PDF files', 'Recover damaged document data', 'Restore unreadable PDFs', 'Process locally for privacy'],
  'optimize-pdf': ['Reduce file size for web sharing', 'Maintain visual quality', 'Optimize for email attachments', 'Local processing for privacy'],
  'pdf-ocr': ['Extract text from scanned PDFs', 'Make PDFs searchable', 'Support multiple languages', 'Local processing for privacy'],
  'pdf-reader': ['View PDFs without downloading', 'Navigate pages easily', 'Zoom and pan controls', 'Works in any browser'],
  'pdf-summarizer': ['Generate concise summaries', 'Save time reading long documents', 'AI-powered summarization', 'Process locally for privacy'],
  'pdf-scanner': ['Convert physical documents to PDF', 'Use your camera as a scanner', 'Auto-detect document edges', 'Save as searchable PDF'],
  'pdf-statistics': ['View word count and page count', 'Analyze document structure', 'Export statistics report', 'Process locally for privacy'],
  'chat-pdf': ['Ask questions about your PDF content', 'Get instant AI-powered answers', 'No need to read entire document', 'Process locally for privacy'],
  'ai-pdf': ['AI-powered PDF processing', 'Smart document analysis', 'Automated summarization', 'Process locally for privacy'],
  'question-generator': ['Generate quiz questions from PDFs', 'Create study materials automatically', 'Multiple question formats', 'Process locally for privacy'],
  'zip-to-pdf': ['Convert ZIP archives to PDF', 'Extract multiple files at once', 'Package as single PDF', 'Process locally for privacy'],
  'pdf-to-zip': ['Package PDF as ZIP archive', 'Combine multiple files', 'Reduce download size', 'Process locally for privacy'],
  'accessible-pdf': ['Make PDFs WCAG compliant', 'Add document structure tags', 'Improve screen reader support', 'Process locally for privacy'],
  'add-page-numbers-to-pdf': ['Add page numbers to any position', 'Custom number format and style', 'Apply to all or selected pages', 'Process locally for privacy'],
  'crop-pdf': ['Trim margins and unwanted areas', 'Focus on important content', 'Custom crop dimensions', 'Process locally for privacy'],
  'pdf-to-jpg': ['Convert PDF pages to JPG images', 'High-quality image output', 'Batch convert multiple pages', 'Process locally for privacy'],
  'pdf-to-png': ['Convert PDF pages to PNG images', 'Lossless image quality', 'Transparent background support', 'Process locally for privacy'],
  'pdf-to-ppt': ['Convert PDF to PowerPoint', 'Editable presentation slides', 'Preserve layout and formatting', 'Process locally for privacy'],
  'pdf-to-excel': ['Convert PDF tables to Excel', 'Editable spreadsheets', 'Preserve data formatting', 'Process locally for privacy'],
  'html-to-pdf': ['Convert web pages to PDF', 'Preserve HTML formatting', 'Custom page size and margins', 'Process locally for privacy'],
  'image-pdf': ['Convert images to PDF documents', 'Combine multiple images', 'Custom page size options', 'Process locally for privacy'],
  'pages-to-pdf': ['Convert Apple Pages to PDF', 'Cross-platform compatibility', 'Preserve formatting', 'Process locally for privacy'],
  'hwp-to-pdf': ['Convert HWP to PDF', 'Korean document support', 'Preserve formatting', 'Process locally for privacy'],
  'epub-to-pdf': ['Convert ebooks to PDF', 'Preserve book formatting', 'Read on any device', 'Process locally for privacy'],
  'csv-to-pdf': ['Convert CSV to formatted PDF', 'Table formatting options', 'Batch process files', 'Process locally for privacy'],
  'excel-to-pdf': ['Convert Excel to PDF', 'Preserve spreadsheet formatting', 'Professional output', 'Process locally for privacy'],
  'ppt-to-pdf': ['Convert PowerPoint to PDF', 'Preserve slide layout', 'Professional output', 'Process locally for privacy'],
  'odt-to-pdf': ['Convert ODT to PDF', 'OpenDocument support', 'Preserve formatting', 'Process locally for privacy'],
  'ods-to-pdf': ['Convert ODS to PDF', 'Spreadsheet support', 'Preserve formatting', 'Process locally for privacy'],
  'odp-to-pdf': ['Convert ODP to PDF', 'Presentation support', 'Preserve formatting', 'Process locally for privacy'],
  'rtf-to-pdf': ['Convert RTF to PDF', 'Rich text support', 'Preserve formatting', 'Process locally for privacy'],
  'txt-to-pdf': ['Convert text to PDF', 'Text formatting options', 'Simple and fast', 'Process locally for privacy'],
  'bmp-to-pdf': ['Convert BMP to PDF', 'Image to document', 'Simple conversion', 'Process locally for privacy'],
  'tiff-to-pdf': ['Convert TIFF to PDF', 'Multi-page TIFF support', 'Document conversion', 'Process locally for privacy'],
  'gif-to-pdf': ['Convert GIF to PDF', 'Image to document', 'Simple conversion', 'Process locally for privacy'],
  'webp-to-pdf': ['Convert WEBP to PDF', 'Modern image format support', 'Simple conversion', 'Process locally for privacy'],
  'heic-to-pdf': ['Convert HEIC to PDF', 'iPhone photo support', 'Simple conversion', 'Process locally for privacy'],
  'png-to-pdf': ['Convert PNG to PDF', 'Image to document', 'Simple conversion', 'Process locally for privacy'],
}

function slugToTitle(slug) {
  if (TOOL_NAMES[slug]) return TOOL_NAMES[slug]
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

function getPathType(pathname) {
  const segments = pathname.split('/').filter(Boolean)
  if (segments.length <= 1) return 'home'
  if (pathname.includes('/blog')) return 'blog'
  if (pathname.startsWith('/templates')) return 'templates'
  return 'tool'
}

function getLastSegment(pathname) {
  return pathname.split('/').filter(Boolean).pop() || ''
}

function relatedToolsFor(slug) {
  const s = slug.toLowerCase()
  const tools = []
  const add = (path) => {
    if (path && !tools.includes(path)) tools.push(path)
  }
  if (/merge|combine|join/.test(s)) add('/merge-pdf')
  if (/split|separate|divide/.test(s)) add('/split-pdf')
  if (/compress|shrink|reduce/.test(s)) add('/compress-pdf')
  if (/word|docx/.test(s)) add('/pdf-to-word')
  if (/jpg|jpeg|image|png|photo/.test(s)) add('/jpg-to-pdf')
  if (/protect|password|encrypt/.test(s)) add('/protect-pdf')
  if (/unlock/.test(s)) add('/unlock-pdf')
  if (/sign|signature/.test(s)) add('/sign-pdf')
  if (/translate/.test(s)) add('/translate-pdf')
  if (/rotate/.test(s)) add('/rotate-pdf-pages')
  if (/delete|remove/.test(s)) add('/delete-pdf-pages')
  if (/extract/.test(s)) add('/extract-pdf-pages')
  if (/reorder|organize/.test(s)) add('/reorder-pdf-pages')
  if (/form|fill/.test(s)) add('/fill-pdf-form')
  if (/annotate|edit/.test(s)) add('/annotate-pdf')
  if (/ocr/.test(s)) add('/pdf-ocr')
  if (/reader|view/.test(s)) add('/pdf-reader')
  if (tools.length === 0) { add('/merge-pdf'); add('/compress-pdf'); add('/split-pdf') }
  return tools.slice(0, 3)
}

function getIconFor(toolSlug) {
  const s = toolSlug.toLowerCase()
  if (/merge|combine|join/.test(s)) return Combine
  if (/split|separate|divide/.test(s)) return Scissors
  if (/compress|shrink|reduce/.test(s)) return Minimize2
  if (/rotate/.test(s)) return RotateCw
  if (/protect|password|encrypt/.test(s)) return ShieldCheck
  if (/unlock/.test(s)) return LockKeyholeOpen
  if (/sign|signature/.test(s)) return Signature
  if (/translate/.test(s)) return Languages
  if (/edit/.test(s)) return FilePenLine
  if (/annotate/.test(s)) return PenLine
  if (/form|fill/.test(s)) return ClipboardList
  if (/delete|remove/.test(s)) return Eraser
  if (/extract/.test(s)) return Copy
  if (/reorder|organize/.test(s)) return GripVertical
  if (/word|docx/.test(s)) return FileDown
  if (/jpg|jpeg|image|png|photo/.test(s)) return Image
  if (/pdf-to-jpg|pdf-to-png/.test(s)) return FileImage
  if (/ocr/.test(s)) return ScanText
  if (/reader|view/.test(s)) return FileText
  if (/csv|excel/.test(s)) return TableProperties
  if (/ppt|powerpoint/.test(s)) return Presentation
  if (/html/.test(s)) return FileCode
  if (/zip/.test(s)) return Files
  if (/stamp|watermark/.test(s)) return Stamp
  if (/redact/.test(s)) return Eraser
  if (/crop/.test(s)) return Crop
  if (/number|page/.test(s)) return Hash
  if (/draw/.test(s)) return PenTool
  if (/repair|fix/.test(s)) return Wrench
  if (/optimize/.test(s)) return Zap
  if (/reader|view/.test(s)) return Cloud
  return FileText
}

const LANGUAGE_NAMES = {
  ar: 'Arabic', cn: 'Chinese (Simplified)', da: 'Danish', de: 'German',
  en: 'English', es: 'Spanish', fr: 'French', hi: 'Hindi', id: 'Indonesian',
  it: 'Italian', jp: 'Japanese', kr: 'Korean', 'ms-MY': 'Malay',
  nb: 'Norwegian', nl: 'Dutch', pl: 'Polish', pt: 'Portuguese',
  ru: 'Russian', sv: 'Swedish', th: 'Thai', tr: 'Turkish', uk: 'Ukrainian',
  vi: 'Vietnamese', 'zh-TW': 'Chinese (Traditional)',
}

const LANGUAGE_CODES = {
  ar: true, cn: true, da: true, de: true, en: true, es: true, fr: true,
  hi: true, id: true, it: true, jp: true, kr: true, 'ms-MY': true,
  nb: true, nl: true, pl: true, pt: true, ru: true, sv: true, th: true,
  tr: true, uk: true, vi: true, 'zh-TW': true,
}

function segmentsLength(pathname) {
  return pathname.split('/').filter(Boolean).length
}

function buildContent(pathname, type, last, lang) {
  const isLanguageHome = type === 'home' && segmentsLength(pathname) === 1 && !!LANGUAGE_CODES[last]
  const toolName = slugToTitle(last)
  const desc = TOOL_DESCRIPTIONS[last] || `Free online ${toolName}. Process PDFs locally in your browser with PDF Kigali - no installation, no signup, no daily limits.`
  const steps = TOOL_STEPS[last] || [
    `Upload your ${toolName.toLowerCase()} file`,
    `Configure your ${toolName.toLowerCase()} settings`,
    `Process your document`,
    `Download the result`,
  ]
  const benefits = TOOL_BENEFITS[last] || [
    'Free online processing - no installation required',
    'Local processing - files stay in your browser',
    'No signup or account required',
    'Free with no daily task limits',
  ]
  const related = relatedToolsFor(last)
  const Icon = getIconFor(last)

  let title
  let description
  let eyebrow

  if (type === 'home') {
    title = isLanguageHome ? `${LANGUAGE_NAMES[lang] || lang} PDF Tools` : 'PDF Kigali - Free Online PDF Tools'
    description = isLanguageHome
      ? `Free PDF tools for ${LANGUAGE_NAMES[lang] || lang} speakers. Convert, compress, merge, split, edit, sign, and translate PDFs in your browser. No installation required.`
      : desc
    eyebrow = isLanguageHome ? `${LANGUAGE_NAMES[lang] || lang} PDF Tools` : 'PDF Kigali'
  } else if (type === 'blog') {
    title = `${toolName} | PDF Kigali Blog`
    description = `Read about ${toolName.toLowerCase()} and PDF productivity tips. Free browser-based PDF tools from PDF Kigali.`
    eyebrow = 'Blog'
  } else if (type === 'templates') {
    title = `${toolName} Templates | PDF Kigali`
    description = `Free ${toolName.toLowerCase()} templates and document examples. Download and customize PDF templates with PDF Kigali.`
    eyebrow = 'Templates'
  } else {
    title = `${toolName} - PDF Kigali`
    description = desc
    eyebrow = 'PDF Tools'
  }

  return { title, description, eyebrow, type, toolName, last, lang, related, steps, benefits, Icon }
}

export default function PSEOPage({ pathname }) {
  const { t } = useTranslation()
  const type = getPathType(pathname)
  const last = getLastSegment(pathname)
  const lang = pathname.split('/').filter(Boolean)[0]
  const content = buildContent(pathname, type, last, lang)
  const valid = Object.prototype.hasOwnProperty.call(pseoPaths, pathname)

  useEffect(() => {
    document.title = content.title
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', content.description)
    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) canonical.setAttribute('href', `${BASE_URL}${pathname}`)
  }, [pathname, content.title, content.description])

  if (!valid) {
    return (
      <main className="tool-page info-page coming-soon-page">
        <div className="coming-soon-card">
          <span className="coming-soon-icon" aria-hidden="true">
            <FileText size={25} />
          </span>
          <p className="eyebrow">{t('megaMenu.notFoundLabel')}</p>
          <h1>{t('megaMenu.notFoundTitle')}</h1>
          <p>{t('megaMenu.notFoundDescription')}</p>
          <Link className="primary-button coming-soon-home" to="/">
            <ArrowLeft size={16} aria-hidden="true" />
            {t('common.backHome')}
          </Link>
        </div>
      </main>
    )
  }

  const Icon = content.Icon
  const schema = {
    '@context': 'https://schema.org',
    '@type': type === 'blog' ? 'BlogPosting' : type === 'templates' ? 'CreativeWork' : 'SoftwareApplication',
    name: content.title,
    description: content.description,
    url: `${BASE_URL}${pathname}`,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web Browser',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    ...(type === 'tool' ? {
      featureList: content.benefits,
      browserRequirements: 'Modern web browser with JavaScript enabled',
    } : {}),
  }

  return (
    <main className="tool-page pseo-page">
      <script type="application/ld+json">{JSON.stringify(schema)}</script>

      <div className="breadcrumb">
        <Link to="/"><Home size={14} /> {t('toolShell.breadcrumbHome')}</Link>
        <span className="separator"><ArrowRight size={14} /></span>
        <span>{content.eyebrow}</span>
        {type !== 'home' && (
          <>
            <span className="separator"><ArrowRight size={14} /></span>
            <span>{content.title}</span>
          </>
        )}
      </div>
      <div className="tool-page-header">
        <span className="tool-page-icon" style={{ '--tool-accent': '#2563eb' }}>
          <Icon size={32} />
        </span>
        <div>
          <h1>{content.title}</h1>
          <p className="lead">{content.description}</p>
        </div>
      </div>
      {type === 'tool' && (
        <>
          <section className="pseo-howto">
            <div className="container">
              <h2>How to Use {content.toolName}</h2>
              <ol className="steps-list">
                {content.steps.map((step, index) => (
                  <li key={index} className="step-item">
                    <span className="step-number">{index + 1}</span>
                    <span className="step-text">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>
          <section className="pseo-benefits">
            <div className="container">
              <h2>Why Use PDF Kigali for {content.toolName}?</h2>
              <ul className="benefits-list">
                {content.benefits.map((benefit, index) => (
                  <li key={index} className="benefit-item">
                    <CheckCircle size={20} className="benefit-icon" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </>
      )}
      <section className="pseo-content">
        <div className="container">
          <h2>{type === 'home' ? 'Free PDF Tools' : `About ${content.toolName}`}</h2>
          <p>
            PDF Kigali provides free, privacy-first PDF tools that run entirely in your browser.{' '}
            {type === 'tool'
              ? `Use ${content.toolName.toLowerCase()} to process your documents locally - no files are uploaded to any server.`
              : type === 'blog'
              ? 'Explore our blog for guides, tutorials, and PDF productivity tips.'
              : 'Browse our collection of free document templates and examples.'}
          </p>
          <div className="feature-grid">
            <article className="feature-card"><Shield size={20} /> Private processing - files stay in your browser</article>
            <article className="feature-card"><Zap size={20} /> No installation or signup required</article>
            <article className="feature-card"><FileText size={20} /> Free with no daily task limits</article>
          </div>
        </div>
      </section>
      {content.related.length > 0 && (
        <section className="pseo-related">
          <div className="container">
            <h2>Related Tools</h2>
            <div className="tools-grid">
              {content.related.map((toolPath) => {
                const toolName = slugToTitle(toolPath.replace('/', ''))
                const ToolIcon = getIconFor(toolPath.replace('/', ''))
                return (
                  <a key={toolPath} href={toolPath} className="tool-link">
                    <ToolIcon size={20} />
                    <span>{toolName}</span>
                    <ArrowRight size={16} />
                  </a>
                )
              })}
            </div>
          </div>
        </section>
      )}
      <section className="pseo-cta">
        <div className="container">
          <h2>Try PDF Kigali Today</h2>
          <p>Free, private, and works offline. Start processing PDFs instantly.</p>
          <a href={content.related[0] || '/merge-pdf'} className="btn primary">
            <ArrowRight size={18} />
            {type === 'home' ? 'Get Started' : 'Try It Free'}
          </a>
        </div>
      </section>
    </main>
  )
}
