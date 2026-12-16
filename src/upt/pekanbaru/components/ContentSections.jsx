import { ArrowRight, CheckCircle2, FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import FaqCategoryPanel from '../../../components/FaqCategoryPanel'
import IndukNewsSection from '../../../components/IndukNewsSection'
import { apiAssetFallbackUrl, apiAssetUrl } from '../../../services/api'
import { formatDate, getNewsDate, getNewsExcerpt, getNewsTitle, stripHtml } from '../../../utils/format'

function serviceName(item) {
  return item?.jenis_layanan || item?.nama || item?.nama_layanan || 'Layanan Samsat'
}

function serviceDescription(item) {
  return item?.keterangan || stripHtml(item?.komponen?.[0]?.uraian || '') || 'Informasi persyaratan dan alur layanan tersedia.'
}

export default function ContentSections({ office, data }) {
  const services = data.services.filter((item) => [1, 2, 4, 8, 9].includes(Number(item.id)))
  const news = data.news.slice(0, 3)
  const faq = data.faq

  return (
    <>
      <section className="relative z-10 mx-auto max-w-7xl px-5 pt-8 sm:px-8 sm:pt-10">
        <div className="grid grid-cols-1 overflow-hidden rounded-b-2xl border border-slate-100 bg-white shadow-[0_18px_60px_rgba(15,23,42,.08)] sm:grid-cols-3">
          {[
            ['✓', 'Mudah', 'Informasi mudah dipahami'],
            ['◎', 'Cepat', 'Alur layanan lebih jelas'],
            ['✳', 'Transparan', 'Mengutamakan masyarakat'],
          ].map(([icon, title, text], index) => (
            <div key={title} className={`flex items-center gap-4 p-6 ${index < 2 ? 'border-b border-slate-100 sm:border-b-0 sm:border-r' : ''}`}>
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--upt-surface-soft)] text-[var(--upt-primary)]">{icon}</span>
              <div><p className="text-sm font-extrabold text-slate-900">{title}</p><p className="text-xs text-slate-500">{text}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section id="profil" className="mx-auto grid max-w-7xl gap-10 px-5 py-24 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
        <div><p className="mb-4 text-xs font-extrabold tracking-[.2em] text-[var(--upt-primary)]">TENTANG KAMI</p><h2 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">Layanan publik yang dekat dengan masyarakat</h2></div>
        <div className="lg:pl-12"><p className="text-base leading-8 text-slate-600">Kami berkomitmen menghadirkan pelayanan administrasi kendaraan yang jelas, tertib, dan semakin mudah diakses.</p><div className="mt-7 flex items-center gap-3"><span className="h-1 w-12 rounded-full bg-[var(--upt-primary)]" /><span className="text-xs font-bold tracking-wider text-slate-500">UPT PEKANBARU KOTA • BAPENDA RIAU</span></div></div>
      </section>

      <section id="layanan" className="bg-[var(--upt-surface-soft)]/70 py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div><p className="mb-4 text-xs font-extrabold tracking-[.2em] text-[var(--upt-primary)]">LAYANAN KAMI</p><h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Apa yang bisa kami bantu?</h2><p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">Pilih layanan untuk melihat gambaran informasi dan persyaratan yang perlu dipersiapkan.</p></div>
            <a href="#kontak" className="rounded-full border border-[var(--upt-primary)]/30 px-5 py-3 text-xs font-bold text-[var(--upt-primary)] hover:bg-white">Butuh bantuan? ↗</a>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {services.map((item, index) => (
              <Link key={item.id || index} to={`/${office.slug}/layanan/${item.id}`} className="group rounded-xl border-0 border-l-4 border-[var(--upt-primary)] bg-white p-6 shadow-[0_12px_30px_rgba(6,78,59,.07)]">
                <div className="mb-8 flex items-center justify-between"><span className="text-sm font-bold tracking-[.18em] text-[var(--upt-primary)]">{String(index + 1).padStart(2, '0')}</span><span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--upt-primary)]/10 text-[var(--upt-primary)]"><FileText className="h-5 w-5" /></span></div>
                <h3 className="mb-2 text-lg font-bold text-slate-900">{serviceName(item)}</h3>
                <p className="line-clamp-3 text-sm leading-6 text-slate-500">{serviceDescription(item)}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--upt-primary)]">Lihat detail <ArrowRight className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="berita" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-5"><div><p className="mb-4 text-xs font-extrabold tracking-[.2em] text-[var(--upt-primary)]">KABAR & INFORMASI</p><h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Berita terbaru</h2><p className="mt-3 text-sm text-slate-500">Informasi dan kabar seputar pelayanan UPT.</p></div></div>
        <div className="grid gap-6 md:grid-cols-3">
          {news.map((item) => (
            <Link key={item.id} to={`/${office.slug}/berita/${item.id}`} className="block overflow-hidden rounded-[1.25rem] border border-slate-200 bg-white">
              <img src={apiAssetUrl(item.cover)} alt={getNewsTitle(item)} className="h-40 w-full object-cover" onError={(event) => { const fallback = apiAssetFallbackUrl(item.cover); if (fallback && event.currentTarget.src !== fallback) event.currentTarget.src = fallback }} />
              <div className="p-6"><p className="mb-2 text-xs text-slate-400">{formatDate(getNewsDate(item))}</p><h3 className="mb-2 text-lg font-bold leading-snug text-slate-900">{getNewsTitle(item)}</h3><p className="line-clamp-3 text-sm leading-6 text-slate-500">{getNewsExcerpt(item)}</p></div>
            </Link>
          ))}
        </div>
      </section>

      <IndukNewsSection accent="var(--upt-primary)" />

      <section id="faq" className="bg-slate-50 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[.7fr_1.3fr]">
          <div><p className="mb-4 text-xs font-extrabold tracking-[.2em] text-[var(--upt-primary)]">PUSAT BANTUAN</p><h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Pertanyaan yang sering diajukan.</h2><p className="mt-4 text-sm leading-7 text-slate-500">Temukan jawaban singkat untuk membantu Anda mempersiapkan kebutuhan layanan.</p></div>
          <FaqCategoryPanel categories={data.categories} faq={faq} accent="var(--upt-primary)" />
        </div>
      </section>

      <section id="kontak" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[var(--upt-primary)] px-7 py-12 text-white sm:px-12 sm:py-14">
          <div className="absolute -right-12 -top-24 h-72 w-72 rounded-full border border-white/10" /><div className="absolute -right-4 -top-16 h-56 w-56 rounded-full border border-white/10" />
          <div className="relative max-w-2xl"><p className="mb-4 text-xs font-bold tracking-[.2em] text-[var(--upt-secondary)]">KAMI SIAP MEMBANTU</p><h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">Informasi pajak kendaraan</h2><p className="mt-4 text-sm leading-7 text-white/70">Dapatkan informasi lengkap mengenai pajak kendaraan bermotor melalui kanal resmi Bapenda Provinsi Riau.</p><a href="https://bapenda.riau.go.id/informasi-pajak-kendaraan" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[var(--upt-secondary)] px-6 text-sm font-extrabold text-[var(--upt-primary)]">Buka informasi pajak ↗</a></div>
        </div>
      </section>
    </>
  )
}
