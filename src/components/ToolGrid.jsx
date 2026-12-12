import { FileText, Image, Minimize2, Combine, Files, Scissors, RotateCw, Trash2, Copy, GripVertical, Highlighter, ClipboardPenLine, Signature, LockKeyholeOpen, ShieldCheck, Languages } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import ToolCard from './ToolCard'

const tools = [
  { key: 'pdfToWord', to: '/pdf-to-word', icon: FileText, color: '#2563eb' },
  { key: 'translatePdf', to: '/translate-pdf', icon: Languages, color: '#7c3aed' },
  { key: 'jpgToPdf', to: '/jpg-to-pdf', icon: Image, color: '#ef6c45' },
  { key: 'compressPdf', to: '/compress-pdf', icon: Minimize2, color: '#16a34a' },
  { key: 'mergePdf', to: '/merge-pdf', icon: Combine, color: '#7c3aed' },
  { key: 'wordToPdf', to: '/word-to-pdf', icon: Files, color: '#0891b2' },
  { key: 'splitPdf', to: '/split-pdf', icon: Scissors, color: '#2563eb' },
  { key: 'rotatePdf', to: '/rotate-pdf-pages', icon: RotateCw, color: '#7c3aed' },
  { key: 'deletePdf', to: '/delete-pdf-pages', icon: Trash2, color: '#ef6c45' },
  { key: 'extractPdf', to: '/extract-pdf-pages', icon: Copy, color: '#16a34a' },
  { key: 'reorderPdf', to: '/reorder-pdf-pages', icon: GripVertical, color: '#0891b2' },
  { key: 'annotatePdf', to: '/annotate-pdf', icon: Highlighter, color: '#7c3aed' },
  { key: 'fillPdf', to: '/fill-pdf-form', icon: ClipboardPenLine, color: '#0891b2' },
  { key: 'signPdf', to: '/sign-pdf', icon: Signature, color: '#2563eb' },
  { key: 'protectPdf', to: '/protect-pdf', icon: ShieldCheck, color: '#16a34a' },
  { key: 'unlockPdf', to: '/unlock-pdf', icon: LockKeyholeOpen, color: '#ef6c45' },
]

export default function ToolGrid() {
  const { t } = useTranslation()
  return (
    <section className="tool-section" id="tools">
      <div className="section-heading">
        <div><span>{t('home.popular')}</span><h2>{t('home.toolSectionTitle')}</h2></div>
        <p>{t('home.toolSectionDescription')}</p>
      </div>
      <div className="tool-grid">
        {tools.map(({ key, ...tool }) => <ToolCard key={key} {...tool} title={t(`tools.${key}.0`)} description={t(`tools.${key}.1`)} />)}
      </div>
    </section>
  )
}
