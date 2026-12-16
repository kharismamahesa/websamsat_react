import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect } from 'react'
import { useNewsPagination } from '../../../hooks/useNewsPagination'
import Header from '../components/Header'
import Footer from '../components/Footer'
import NewsCard from '../components/NewsCard'
import { THEME_STYLE } from '../components/Colors'

export default function NewsPage({ office }) {
  const { items, pagination, status, error, page, setPage } = useNewsPagination(office.kantorId, 8)
  useEffect(() => { document.title = `Berita ${office.name} | Bapenda Provinsi Riau` }, [office.name])
  const changePage = (next) => { if (next >= 1 && next <= pagination.last) setPage(next) }

  return (
    <div style={THEME_STYLE} className="min-h-screen bg-[var(--upt-surface)] text-slate-800 antialiased">
      <Header office={office} pageMode />
      <main className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="rounded-[2rem_1rem_2rem_1rem] bg-[var(--upt-surface-card)] p-8 border border-[var(--upt-border)]">
          <p className="text-xs font-extrabold tracking-[.2em] text-[var(--upt-primary)]">KABAR & INFORMASI</p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Berita {office.name}</h1>
          <p className="mt-3 text-sm text-slate-500">Informasi dan kabar seputar pelayanan UPT.</p>
        </div>
        <div className="mt-12">
          {status === 'loading' && <p className="rounded-[1.5rem] border border-[var(--upt-border)] bg-[var(--upt-surface-card)] p-10 text-center text-slate-500">Berita sedang dimuat...</p>}
          {status === 'error' && <p className="rounded-[1.5rem] border border-red-100 bg-red-50 p-10 text-center text-red-700">{error}</p>}
          {status === 'ready' && items.length === 0 && <p className="rounded-[1.5rem] border border-dashed border-[var(--upt-border)] bg-[var(--upt-surface-card)] p-12 text-center text-slate-500">Berita masih belum di muat.</p>}
          {status === 'ready' && items.length > 0 && (
            <>
              <div className="grid gap-6 md:grid-cols-2">{items.map((item) => <NewsCard key={item.id} item={item} officeSlug={office.slug} />)}</div>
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
  return <nav className="mt-12 flex items-center justify-center gap-2" aria-label="Pagination berita"><button type="button" onClick={() => changePage(page - 1)} disabled={page <= 1} className="grid h-11 w-11 place-items-center rounded-full border border-[var(--upt-border)] bg-[var(--upt-surface-card)] disabled:opacity-40"><ChevronLeft /></button>{Array.from({ length: last }, (_, i) => i + 1).filter((n) => n === 1 || n === last || Math.abs(n - page) <= 1).map((n) => <button key={n} type="button" onClick={() => changePage(n)} className={`grid h-11 w-11 place-items-center rounded-full text-sm font-bold ${n === page ? 'bg-[var(--upt-primary)] text-white' : 'border border-[var(--upt-border)] bg-[var(--upt-surface-card)] text-slate-700'}`}>{n}</button>)}<button type="button" onClick={() => changePage(page + 1)} disabled={page >= last} className="grid h-11 w-11 place-items-center rounded-full border border-[var(--upt-border)] bg-[var(--upt-surface-card)] disabled:opacity-40"><ChevronRight /></button></nav>
}
