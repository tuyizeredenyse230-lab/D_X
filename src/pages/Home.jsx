import Hero from '../components/Hero'
import ToolGrid from '../components/ToolGrid'
import { LockKeyhole, UserX, Zap, LayoutGrid, Gauge, ShieldCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const benefits = [
  [LockKeyhole, 'free'],
  [UserX, 'account'],
  [ShieldCheck, 'local'],
  [LayoutGrid, 'simple'],
  [Gauge, 'fast'],
  [Zap, 'private'],
]

export default function Home() {
  const { t } = useTranslation()
  return (
    <>
      <Hero />
      <main>
        <ToolGrid />
        <section className="benefits-section">
          <div className="section-heading centered"><div><span>{t('home.whyChoose')}</span><h2>{t('home.benefitsTitle')}</h2></div></div>
          <div className="benefit-grid">
            {benefits.map(([Icon, key]) => (
              <article key={key}><span><Icon size={23} /></span><div><h3>{t(`home.benefits.${key}.0`)}</h3><p>{t(`home.benefits.${key}.1`)}</p></div></article>
            ))}
          </div>
        </section>
        <section className="steps-section">
          <div className="section-heading centered"><div><span>{t('home.howItWorks')}</span><h2>{t('home.stepsTitle')}</h2></div></div>
          <div className="steps-grid">
            {[0, 1, 2].map((index) => (
              <article key={index}><b>{index + 1}</b><h3>{t(`home.steps.${index}.0`)}</h3><p>{t(`home.steps.${index}.1`)}</p></article>
            ))}
          </div>
        </section>
      </main>
    </>
  )
}
