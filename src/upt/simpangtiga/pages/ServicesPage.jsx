import SharedServicesPage from '../../../pages/ServicesPage'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { THEME_STYLE } from '../components/Colors'

export default function ServicesPage({ office }) {
  return <div style={THEME_STYLE} className="min-h-screen"><Header office={office} pageMode /><SharedServicesPage office={office} variant="simpangtiga" /><Footer office={office} /></div>
}
