import { useTranslation } from 'react-i18next'

export default function ProgressBar({ progress, label = 'common.processing' }) {
  const { t } = useTranslation()
  return (
    <div className="progress-wrap" role="progressbar" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100">
      <div className="progress-label"><span>{t(label)}</span><strong>{progress}%</strong></div>
      <div className="progress-track"><div style={{ width: `${progress}%` }} /></div>
    </div>
  )
}
