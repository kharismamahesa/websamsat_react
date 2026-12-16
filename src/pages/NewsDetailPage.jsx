import DOMPurify from 'dompurify'
import { ArrowLeft, CalendarDays, UserRound } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { useNewsDetail } from '../hooks/useNewsDetail'
import { apiAssetFallbackUrl, apiAssetUrl } from '../services/api'
import { formatDate, getNewsDate, getNewsTitle } from '../utils/format'

const THEMES = {
  pekanbaru: {
    page: 'bg-[#f7faf7]',
    header: 'border-l-4 border-[#087f5b] pl-5',
    accent: 'text-[#087f5b]',
    article: 'rounded-2xl border border-slate-200 bg-white',
    image: 'rounded-2xl',
  },
  dumai: {
    page: 'bg-[#eff9fb]',
    header: 'rounded-[2rem] bg-[#075985] p-8 text-white',
    accent: 'text-[#f28b68]',
    article: 'rounded-[2rem] border border-[#b9e1e9] bg-[#faffff]',
    image: 'rounded-[2rem]',
  },
  simpangtiga: {
    page: 'bg-[#edf5fb]',
    header: 'rounded-2xl border border-[#c8dcec] bg-white p-8',
    accent: 'text-[#246b9e]',
    article: 'rounded-2xl border border-[#c8dcec] bg-white',
    image: 'rounded-2xl',
  },
  perawang: {
    page: 'bg-[#f7f5ed]',
    header: 'rounded-[2rem_1rem_2rem_1rem] border border-[#dbe1d2] bg-[#fffefa] p-8',
    accent: 'text-[#39734f]',
    article: 'rounded-[1.5rem] border border-[#e3e5d8] bg-[#fffefa]',
    image: 'rounded-[1.5rem]',
  },
}

export default function NewsDetailPage({ office, variant }) {
  const { id } = useParams()
  const { item, status, error } = useNewsDetail(id, office.kantorId)
  const theme = THEMES[variant]

  return (
    <main className={`min-h-[70vh] px-5 py-20 sm:px-8 ${theme.page}`}>
      <div className="mx-auto max-w-4xl">
        <Link to={`/${office.slug}/berita`} className={`inline-flex items-center gap-2 text-sm font-bold ${theme.accent}`}>
          <ArrowLeft className="h-4 w-4" /> Kembali ke berita
        </Link>

        {status === 'loading' && <p className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500">Detail berita sedang dimuat...</p>}
        {status === 'error' && <p className="mt-8 rounded-2xl border border-red-100 bg-red-50 p-10 text-center text-red-700">{error}</p>}
        {status === 'ready' && item && (
          <article className={`mt-8 p-6 sm:p-8 ${theme.article}`}>
            <p className={`text-xs font-extrabold uppercase tracking-[.2em] ${theme.accent}`}>Berita {office.name}</p>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">{getNewsTitle(item)}</h1>
            <div className="mt-5 flex flex-wrap gap-5 text-sm text-slate-500">
              <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4" /> {formatDate(getNewsDate(item))}</span>
              {(item.author || item.penulis) && <span className="flex items-center gap-2"><UserRound className="h-4 w-4" /> {item.author || item.penulis}</span>}
            </div>
            {item.cover && (
              <img
                src={apiAssetUrl(item.cover)}
                alt={getNewsTitle(item)}
                className={`mt-8 max-h-[560px] w-full object-cover shadow-xl ${theme.image}`}
                onError={(event) => {
                  const fallback = apiAssetFallbackUrl(item.cover)
                  if (fallback && event.currentTarget.src !== fallback) event.currentTarget.src = fallback
                }}
              />
            )}
            <div
              className="news-content mt-10 text-base leading-8 text-slate-600"
              dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item.berita || item.content || '<p>Konten berita belum tersedia.</p>') }}
            />
          </article>
        )}
      </div>
    </main>
  )
}
