import SharedServiceDetailPage from '../../../pages/ServiceDetailPage'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { THEME_STYLE } from '../components/Colors'

export default function ServiceDetailPage({ office }) {
  return <div style={THEME_STYLE} className="min-h-screen"><Header office={office} pageMode /><SharedServiceDetailPage office={office} variant="simpangtiga" /><Footer office={office} /></div>
}
