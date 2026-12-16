import DOMPurify from 'dompurify'
import { ArrowLeft, ChevronDown, FileText } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getLayananDetail } from '../services/api'

const THEMES = {
  pekanbaru: { page: 'bg-[var(--upt-surface)]', card: 'rounded-2xl border border-slate-200 bg-white' },
  dumai: { page: 'bg-[var(--upt-surface)]', card: 'rounded-[2rem] border border-[var(--upt-border)] bg-[var(--upt-surface-card)]' },
  simpangtiga: { page: 'bg-[var(--upt-surface)]', card: 'rounded-2xl border border-[var(--upt-border)] bg-white' },
  perawang: { page: 'bg-[var(--upt-surface)]', card: 'rounded-[1.5rem] border border-[var(--upt-border)] bg-[var(--upt-surface-card)]' },
}

export default function ServiceDetailPage({ office, variant }) {
  const { id } = useParams()
  const [item, setItem] = useState(null)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')
  const theme = THEMES[variant]

  useEffect(() => {
    let active = true
    setStatus('loading')
    getLayananDetail(id)
      .then((value) => {
        if (!active) return
        setItem(value)
        setStatus('ready')
      })
      .catch((reason) => {
        if (!active) return
        setError(reason.message)
        setStatus('error')
      })
    return () => { active = false }
  }, [id])

  return (
    <main className={`min-h-[70vh] px-5 py-20 sm:px-8 ${theme.page}`}>
      <div className="mx-auto max-w-4xl">
        <Link to={`/${office.slug}/layanan`} className="inline-flex items-center gap-2 text-sm font-bold text-[var(--upt-primary)]">
          <ArrowLeft className="h-4 w-4" /> Kembali ke layanan
        </Link>

        {status === 'loading' && <p className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500">Detail layanan sedang dimuat...</p>}
        {status === 'error' && <p className="mt-8 rounded-2xl border border-red-100 bg-red-50 p-10 text-center text-red-700">{error}</p>}
        {status === 'ready' && item && (
          <article className={`mt-8 p-6 sm:p-8 ${theme.card}`}>
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[var(--upt-primary)]/10 text-[var(--upt-primary)]"><FileText className="h-6 w-6" /></span>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[var(--upt-primary)]">Detail layanan</p>
                <h1 className="mt-2 text-3xl font-extrabold leading-tight text-slate-900">{item.jenis_layanan || item.nama || item.nama_layanan}</h1>
                {item.keterangan && <p className="mt-3 text-sm leading-7 text-slate-500">{item.keterangan}</p>}
              </div>
            </div>

            <div className="mt-8 space-y-3">
              {(item.komponen || []).map((component, index) => (
                <details key={component.id || index} className="group rounded-2xl border border-slate-200 bg-white p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-bold text-slate-900">
                    <span>{component.komponen || component.nama || `Informasi ${index + 1}`}</span>
                    <ChevronDown className="h-5 w-5 shrink-0 text-slate-400 transition group-open:rotate-180" />
                  </summary>
                  <div
                    className="news-content mt-4 pl-0 text-sm leading-7 text-slate-600"
                    dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(component.uraian || component.deskripsi || component.keterangan || '<p>Informasi belum tersedia.</p>') }}
                  />
                </details>
              ))}
              {(!item.komponen || item.komponen.length === 0) && (
                <p className="rounded-2xl border border-dashed border-slate-300 p-6 text-sm text-slate-500">Informasi detail layanan masih belum dimuat.</p>
              )}
            </div>
          </article>
        )}
      </div>
    </main>
  )
}
