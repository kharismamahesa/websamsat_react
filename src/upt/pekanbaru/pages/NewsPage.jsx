import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect } from 'react'
import { useNewsPagination } from '../../../hooks/useNewsPagination'
import Header from '../components/Header'
import Footer from '../components/Footer'
import NewsCard from '../components/NewsCard'
import { THEME_STYLE } from '../components/Colors'

export default function NewsPage({ office }) {
  const { items, pagination, status, error, page, setPage } = useNewsPagination(office.kantorId, 9)
  useEffect(() => { document.title = `Berita ${office.name} | Bapenda Provinsi Riau` }, [office.name])
  const changePage = (next) => {
    if (next >= 1 && next <= pagination.last) setPage(next)
  }

  return (
    <div style={THEME_STYLE} className="min-h-screen bg-[var(--upt-surface)] text-slate-800 antialiased">
      <Header office={office} pageMode />
      <main className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="border-l-4 border-[var(--upt-primary)] pl-5">
          <p className="text-xs font-extrabold tracking-[.2em] text-[var(--upt-primary)]">KABAR & INFORMASI</p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Berita {office.name}</h1>
          <p className="mt-3 text-sm text-slate-500">Informasi dan kabar seputar pelayanan UPT.</p>
        </div>
        <div className="mt-12">
          {status === 'loading' && <p className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500">Berita sedang dimuat...</p>}
          {status === 'error' && <p className="rounded-2xl border border-red-100 bg-red-50 p-10 text-center text-red-700">{error}</p>}
          {status === 'ready' && items.length === 0 && <p className="rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500">Berita masih belum di muat.</p>}
          {status === 'ready' && items.length > 0 && (
            <>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{items.map((item) => <NewsCard key={item.id} item={item} officeSlug={office.slug} />)}</div>
              {pagination.last > 1 && <Pagination page={page} last={pagination.last} changePage={changePage} />}
            </>
          )}
        </div>
      </main>
      <Footer office={office} />
    </div>
  )
}

function Pagination({ page, last, changePage }) {
  return (
    <nav className="mt-12 flex items-center justify-center gap-2" aria-label="Pagination berita">
      <button type="button" onClick={() => changePage(page - 1)} disabled={page <= 1} className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white disabled:opacity-40"><ChevronLeft className="h-5 w-5" /></button>
      {Array.from({ length: last }, (_, index) => index + 1).filter((number) => number === 1 || number === last || Math.abs(number - page) <= 1).map((number) => <button key={number} type="button" onClick={() => changePage(number)} className={`grid h-11 w-11 place-items-center rounded-full text-sm font-bold ${number === page ? 'bg-[var(--upt-primary)] text-white' : 'border border-slate-200 bg-white text-slate-700'}`}>{number}</button>)}
      <button type="button" onClick={() => changePage(page + 1)} disabled={page >= last} className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white disabled:opacity-40"><ChevronRight className="h-5 w-5" /></button>
    </nav>
  )
}
