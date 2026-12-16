import { useEffect, useState } from 'react'
import { ArrowRight, FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getLayanan } from '../services/api'
import { stripHtml } from '../utils/format'

const THEMES = {
  pekanbaru: {
    page: 'bg-[var(--upt-surface)]',
    title: 'border-l-4 border-[var(--upt-primary)] pl-5',
    titleText: 'text-slate-900',
    descriptionText: 'text-slate-500',
    card: 'rounded-xl border-l-4 border-[var(--upt-primary)] bg-white',
  },
  dumai: {
    page: 'bg-[var(--upt-surface)]',
    title: 'rounded-[2rem] bg-[var(--upt-primary)] p-8 text-[var(--upt-primary-text)]',
    titleText: 'text-[var(--upt-primary-text)]',
    descriptionText: 'text-[var(--upt-primary-text)]/80',
    card: 'rounded-[2rem] border border-[var(--upt-border)] bg-[var(--upt-surface-card)]',
  },
  simpangtiga: {
    page: 'bg-[var(--upt-surface)]',
    title: 'rounded-2xl border border-[var(--upt-border)] bg-white p-8',
    titleText: 'text-slate-900',
    descriptionText: 'text-slate-500',
    card: 'rounded-2xl border border-[var(--upt-border)] bg-white',
  },
  perawang: {
    page: 'bg-[var(--upt-surface)]',
    title: 'rounded-[2rem_1rem_2rem_1rem] border border-[var(--upt-border)] bg-[var(--upt-surface-card)] p-8',
    titleText: 'text-slate-900',
    descriptionText: 'text-slate-500',
    card: 'rounded-[2rem_1rem_2rem_1rem] border border-[var(--upt-border)] bg-[var(--upt-surface-card)]',
  },
}

function serviceName(item) {
  return item?.jenis_layanan || item?.nama || item?.nama_layanan || 'Layanan Samsat'
}

function serviceDescription(item) {
  return item?.keterangan || stripHtml(item?.komponen?.[0]?.uraian || '') || 'Informasi persyaratan dan alur layanan tersedia.'
}

export default function ServicesPage({ office, variant }) {
  const [items, setItems] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')
  const theme = THEMES[variant]

  useEffect(() => {
    let active = true
    setStatus('loading')
    getLayanan(office.kantorId)
      .then((value) => {
        if (!active) return
        setItems(value)
        setStatus('ready')
      })
      .catch((reason) => {
        if (!active) return
        setError(reason.message)
        setStatus('error')
      })
    return () => { active = false }
  }, [office.kantorId])

  return (
    <main className={`min-h-[70vh] px-5 py-20 sm:px-8 ${theme.page}`}>
      <div className="mx-auto max-w-7xl">
        <div className={theme.title}>
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[var(--upt-primary)]">Layanan lengkap</p>
          <h1 className={`mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl ${theme.titleText}`}>Layanan {office.name}</h1>
          <p className={`mt-3 text-sm leading-6 ${theme.descriptionText}`}>Pilih layanan untuk melihat persyaratan dan informasi lengkap.</p>
        </div>

        <div className="mt-12">
          {status === 'loading' && <p className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500">Layanan sedang dimuat...</p>}
          {status === 'error' && <p className="rounded-2xl border border-red-100 bg-red-50 p-10 text-center text-red-700">{error}</p>}
          {status === 'ready' && items.length === 0 && <p className="rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500">Layanan masih belum dimuat.</p>}
          {status === 'ready' && items.length > 0 && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item, index) => (
                <article key={item.id || index} className={`p-6 shadow-sm ${theme.card}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-[.18em] text-[var(--upt-primary)]">{String(index + 1).padStart(2, '0')}</span>
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--upt-primary)]/10 text-[var(--upt-primary)]"><FileText className="h-5 w-5" /></span>
                  </div>
                  <h2 className="mt-6 text-lg font-extrabold text-slate-900">{serviceName(item)}</h2>
                  <p className="mt-3 line-clamp-4 text-sm leading-6 text-slate-500">{serviceDescription(item)}</p>
                  <Link to={`/${office.slug}/layanan/${item.id}`} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[var(--upt-primary)]">
                    Lihat detail <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
