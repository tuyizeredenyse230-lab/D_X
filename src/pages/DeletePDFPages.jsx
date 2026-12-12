import PdfPageTool from './PdfPageTool'
import { useTranslation } from 'react-i18next'

export default function DeletePDFPages() {
  const { t } = useTranslation()
  return <PdfPageTool mode="delete" title={t('tools.deletePdf.0')} description={t('toolPages.delete.0')} accent="#ef6c45" />
}
