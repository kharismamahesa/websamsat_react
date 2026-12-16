import { useEffect } from 'react'
import { useUptData } from '../../../hooks/useUptData'
import Header from '../components/Header'
import Hero from '../components/Hero'
import ContentSections from '../components/ContentSections'
import Footer from '../components/Footer'
import { THEME_STYLE } from '../components/Colors'

export default function HomePage({ office, section }) {
  const data = useUptData(office.kantorId)

  useEffect(() => {
    document.title = `${office.name} | Bapenda Provinsi Riau`
    if (section) {
      window.requestAnimationFrame(() => {
        document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    }
  }, [office.name, section])

  return (
    <div style={THEME_STYLE} className="bg-[var(--upt-surface)] text-slate-800 antialiased">
      <Header office={office} />
      <main>
        <Hero office={office} />
        <ContentSections office={office} data={data} />
      </main>
      <Footer office={office} />
    </div>
  )
}
