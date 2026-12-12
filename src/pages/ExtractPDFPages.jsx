import PdfPageTool from './PdfPageTool'
import { useTranslation } from 'react-i18next'

export default function ExtractPDFPages() {
  const { t } = useTranslation()
  return <PdfPageTool mode="extract" title={t('tools.extractPdf.0')} description={t('toolPages.extract.0')} accent="#16a34a" />
}
