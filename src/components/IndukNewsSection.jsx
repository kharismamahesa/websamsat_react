import { CalendarDays } from 'lucide-react'
import { useIndukNews } from '../hooks/useIndukNews'
import { apiAssetFallbackUrl, apiAssetUrl } from '../services/api'
import { formatDate, getNewsDate, getNewsTitle, stripHtml } from '../utils/format'

function truncateText(value, maxLength = 200) {
  const text = stripHtml(value)
  if (text.length <= maxLength) return text
  return `${text.slice(0, maxLength).trimEnd()}...`
}

export default function IndukNewsSection({ accent }) {
  const { items, status } = useIndukNews()

  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8" aria-labelledby="berita-lainnya">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[.18em]" style={{ color: accent }}>
            Kantor induk
          </p>
          <h2 id="berita-lainnya" className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Berita lainnya
          </h2>
        </div>
        <a
          href="https://bapenda.riau.go.id/berita"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-bold transition hover:opacity-75"
          style={{ color: accent }}
        >
          Lihat semua berita
          <span aria-hidden="true">→</span>
        </a>
      </div>

      {status === 'loading' && (
        <p className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          Berita kantor induk sedang dimuat...
        </p>
      )}
      {status === 'error' && (
        <p className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          Berita kantor induk belum dapat dimuat.
        </p>
      )}
      {status === 'ready' && items.length === 0 && (
        <p className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
          Berita kantor induk masih belum dimuat.
        </p>
      )}
      {status === 'ready' && items.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((item) => {
            const image = apiAssetUrl(item.gambar_url || item.gambar || item.thumbnail)
            const excerpt = truncateText(item.isi || item.berita || item.ringkasan || '')

            return (
              <article
                key={item.id_berita || item.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="h-36 overflow-hidden bg-slate-100">
                  {image ? (
                    <img
                      src={image}
                      alt={getNewsTitle(item)}
                      className="h-full w-full object-cover"
                      loading="lazy"
                      onError={(event) => {
                        const fallback = apiAssetFallbackUrl(item.gambar_url || item.gambar || item.thumbnail)
                        if (fallback && event.currentTarget.src !== fallback) event.currentTarget.src = fallback
                      }}
                    />
                  ) : (
                    <div className="grid h-full place-items-center text-center text-[10px] font-bold text-slate-400">
                      Bapenda Riau
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <p className="flex items-center gap-1 text-[10px] text-slate-400">
                    <CalendarDays className="h-3 w-3 shrink-0" style={{ color: accent }} />
                    {formatDate(getNewsDate(item))}
                  </p>
                  <h3 className="mt-2 line-clamp-3 text-sm font-extrabold leading-5 text-slate-900">
                    {getNewsTitle(item)}
                  </h3>
                  <p className="mt-2 line-clamp-5 text-xs leading-5 text-slate-500">
                    {excerpt || 'Informasi terbaru dari kantor induk Bapenda Riau.'}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}
