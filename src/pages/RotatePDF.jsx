import PdfPageTool from './PdfPageTool'
import { useTranslation } from 'react-i18next'

export default function RotatePDF() {
  const { t } = useTranslation()
  return <PdfPageTool mode="rotate" title={t('tools.rotatePdf.0')} description={t('toolPages.rotate.0')} accent="#7c3aed" />
}
