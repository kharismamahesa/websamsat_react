import { Navigate, Route, Routes, useParams } from 'react-router-dom'
import { getOffice } from '../config/offices'
import LandingPage from '../pages/LandingPage'
import PekanbaruHome from '../upt/pekanbaru/pages/HomePage'
import DumaiHome from '../upt/dumai/pages/HomePage'
import SimpangTigaHome from '../upt/simpangtiga/pages/HomePage'
import PerawangHome from '../upt/perawang/pages/HomePage'
import PekanbaruNews from '../upt/pekanbaru/pages/NewsPage'
import DumaiNews from '../upt/dumai/pages/NewsPage'
import SimpangTigaNews from '../upt/simpangtiga/pages/NewsPage'
import PerawangNews from '../upt/perawang/pages/NewsPage'
import PekanbaruNewsDetail from '../upt/pekanbaru/pages/NewsDetailPage'
import DumaiNewsDetail from '../upt/dumai/pages/NewsDetailPage'
import SimpangTigaNewsDetail from '../upt/simpangtiga/pages/NewsDetailPage'
import PerawangNewsDetail from '../upt/perawang/pages/NewsDetailPage'
import PekanbaruServices from '../upt/pekanbaru/pages/ServicesPage'
import DumaiServices from '../upt/dumai/pages/ServicesPage'
import SimpangTigaServices from '../upt/simpangtiga/pages/ServicesPage'
import PerawangServices from '../upt/perawang/pages/ServicesPage'
import PekanbaruServiceDetail from '../upt/pekanbaru/pages/ServiceDetailPage'
import DumaiServiceDetail from '../upt/dumai/pages/ServiceDetailPage'
import SimpangTigaServiceDetail from '../upt/simpangtiga/pages/ServiceDetailPage'
import PerawangServiceDetail from '../upt/perawang/pages/ServiceDetailPage'

const HOME_PAGES = {
  pekanbarukota: PekanbaruHome,
  dumai: DumaiHome,
  simpangtiga: SimpangTigaHome,
  perawang: PerawangHome,
}

const NEWS_PAGES = {
  pekanbarukota: PekanbaruNews,
  dumai: DumaiNews,
  simpangtiga: SimpangTigaNews,
  perawang: PerawangNews,
}

const NEWS_DETAIL_PAGES = {
  pekanbarukota: PekanbaruNewsDetail,
  dumai: DumaiNewsDetail,
  simpangtiga: SimpangTigaNewsDetail,
  perawang: PerawangNewsDetail,
}

const SERVICE_PAGES = {
  pekanbarukota: PekanbaruServices,
  dumai: DumaiServices,
  simpangtiga: SimpangTigaServices,
  perawang: PerawangServices,
}

const SERVICE_DETAIL_PAGES = {
  pekanbarukota: PekanbaruServiceDetail,
  dumai: DumaiServiceDetail,
  simpangtiga: SimpangTigaServiceDetail,
  perawang: PerawangServiceDetail,
}

function UptPage() {
  const { officeSlug } = useParams()
  const office = getOffice(officeSlug)
  if (!office) return <Navigate to="/" replace />
  const HomePage = HOME_PAGES[office.slug]
  return <HomePage office={office} />
}

function UptNewsPage() {
  const { officeSlug } = useParams()
  const office = getOffice(officeSlug)
  if (!office) return <Navigate to="/" replace />
  const NewsPage = NEWS_PAGES[office.slug]
  return <NewsPage office={office} />
}

function UptNewsDetailPage() {
  const { officeSlug } = useParams()
  const office = getOffice(officeSlug)
  if (!office) return <Navigate to="/" replace />
  const NewsDetailPage = NEWS_DETAIL_PAGES[office.slug]
  return <NewsDetailPage office={office} />
}

function UptSectionPage({ section }) {
  const { officeSlug } = useParams()
  const office = getOffice(officeSlug)
  if (!office) return <Navigate to="/" replace />
  const HomePage = HOME_PAGES[office.slug]
  return <HomePage office={office} section={section} />
}

function UptServicesPage() {
  const { officeSlug } = useParams()
  const office = getOffice(officeSlug)
  if (!office) return <Navigate to="/" replace />
  const ServicesPage = SERVICE_PAGES[office.slug]
  return <ServicesPage office={office} />
}

function UptServiceDetailPage() {
  const { officeSlug } = useParams()
  const office = getOffice(officeSlug)
  if (!office) return <Navigate to="/" replace />
  const ServiceDetailPage = SERVICE_DETAIL_PAGES[office.slug]
  return <ServiceDetailPage office={office} />
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/:officeSlug/berita/:id" element={<UptNewsDetailPage />} />
      <Route path="/:officeSlug/berita" element={<UptNewsPage />} />
      <Route path="/:officeSlug/layanan/:id" element={<UptServiceDetailPage />} />
      <Route path="/:officeSlug/layanan" element={<UptServicesPage />} />
      <Route path="/:officeSlug/faq" element={<UptSectionPage section="faq" />} />
      <Route path="/:officeSlug" element={<UptPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
