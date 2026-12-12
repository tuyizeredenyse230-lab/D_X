import PdfPageTool from './PdfPageTool'
import { useTranslation } from 'react-i18next'

export default function ReorderPDFPages() {
  const { t } = useTranslation()
  return <PdfPageTool mode="reorder" title={t('tools.reorderPdf.0')} description={t('toolPages.reorder.0')} accent="#0891b2" />
}
