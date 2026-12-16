import { CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'
import { apiAssetFallbackUrl, apiAssetUrl } from '../../../services/api'
import { formatDate, getNewsDate, getNewsExcerpt, getNewsTitle } from '../../../utils/format'

export default function NewsCard({ item, officeSlug }) {
  return (
    <Link to={`/${officeSlug}/berita/${item.id}`} className="block overflow-hidden rounded-[2rem] border border-[var(--upt-border)] bg-[var(--upt-surface-card)] shadow-[0_16px_36px_rgba(6,78,59,.08)]">
      <img src={apiAssetUrl(item.cover)} alt={getNewsTitle(item)} className="h-52 w-full object-cover" loading="lazy" onError={(event) => { const fallback = apiAssetFallbackUrl(item.cover); if (fallback && event.currentTarget.src !== fallback) event.currentTarget.src = fallback }} />
      <div className="p-7">
        <p className="flex items-center gap-2 text-xs text-slate-400"><CalendarDays className="h-4 w-4 text-[var(--upt-primary)]" /> {formatDate(getNewsDate(item))}</p>
        <h2 className="mt-3 text-xl font-bold leading-snug text-slate-900">{getNewsTitle(item)}</h2>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">{getNewsExcerpt(item)}</p>
      </div>
    </Link>
  )
}
