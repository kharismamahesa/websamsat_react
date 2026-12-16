import { CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'
import { apiAssetFallbackUrl, apiAssetUrl } from '../../../services/api'
import { formatDate, getNewsDate, getNewsExcerpt, getNewsTitle } from '../../../utils/format'

export default function NewsCard({ item, officeSlug }) {
  return (
    <Link to={`/${officeSlug}/berita/${item.id}`} className="block overflow-hidden rounded-[1.25rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <img
        src={apiAssetUrl(item.cover)}
        alt={getNewsTitle(item)}
        className="h-44 w-full object-cover"
        loading="lazy"
        onError={(event) => {
          const fallback = apiAssetFallbackUrl(item.cover)
          if (fallback && event.currentTarget.src !== fallback) event.currentTarget.src = fallback
        }}
      />
      <div className="p-6">
        <p className="flex items-center gap-2 text-xs text-slate-400"><CalendarDays className="h-4 w-4 text-[var(--upt-primary)]" /> {formatDate(getNewsDate(item))}</p>
        <h2 className="mt-3 text-lg font-bold leading-snug text-slate-900">{getNewsTitle(item)}</h2>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">{getNewsExcerpt(item)}</p>
      </div>
    </Link>
  )
}
