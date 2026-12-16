import SharedNewsDetailPage from '../../../pages/NewsDetailPage'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { THEME_STYLE } from '../components/Colors'

export default function NewsDetailPage({ office }) {
  return (
    <div style={THEME_STYLE} className="min-h-screen bg-[var(--upt-surface)] text-slate-800 antialiased">
      <Header office={office} pageMode />
      <SharedNewsDetailPage office={office} variant="simpangtiga" />
      <Footer office={office} />
    </div>
  )
}
