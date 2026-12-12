import { useTranslation } from 'react-i18next'

export default function About() {
  const { t } = useTranslation()
  return (
    <main className="tool-page info-page">
      <h1>{t('about.title')}</h1>
      <p>{t('about.description')}</p>
      <div className="info-cards">
        <article><h3>{t('about.local')}</h3><p>{t('about.localDescription')}</p></article>
        <article><h3>{t('about.noAccount')}</h3><p>{t('about.noAccountDescription')}</p></article>
        <article><h3>{t('about.expandable')}</h3><p>{t('about.expandableDescription')}</p></article>
      </div>
    </main>
  )
}
