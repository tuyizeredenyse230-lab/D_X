import PdfPageTool from './PdfPageTool'
import { useTranslation } from 'react-i18next'

export default function SplitPDF() {
  const { t } = useTranslation()
  return <PdfPageTool mode="split" title={t('tools.splitPdf.0')} description={t('toolPages.split.0')} accent="#2563eb" />
}
