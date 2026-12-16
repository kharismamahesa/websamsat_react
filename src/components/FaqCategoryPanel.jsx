import DOMPurify from 'dompurify'
import { ChevronDown, CircleHelp } from 'lucide-react'
import { useState } from 'react'

function categoryName(item) {
  return item?.kategori || item?.nama || item?.nama_kategori || 'Kategori'
}

function categoryDescription(item) {
  return item?.keterangan || item?.deskripsi || ''
}

function question(item) {
  return item?.judul || item?.pertanyaan || item?.question || 'Pertanyaan'
}

function answer(item) {
  return item?.informasi || item?.jawaban || item?.answer || item?.konten || ''
}

export default function FaqCategoryPanel({ categories = [], faq = [], accent = '#087f5b' }) {
  const [selectedId, setSelectedId] = useState(null)
  const selectedCategory = categories.find((item) => String(item.id) === String(selectedId))
  const selectedFaq = selectedId
    ? faq.filter((item) => String(item.id_kategori_faq || item.kategori?.id) === String(selectedId))
    : []

  return (
    <div>
      {categories.length === 0 ? (
        <p className="text-sm text-slate-500">Kategori FAQ masih belum dimuat.</p>
      ) : (
        <>
          <p className="mb-4 text-xs font-bold uppercase tracking-[.16em] text-slate-500">Pilih kategori</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {categories.map((category) => {
              const active = String(category.id) === String(selectedId)
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedId(category.id)}
                  className="rounded-2xl border bg-white p-5 text-left transition hover:-translate-y-0.5 hover:shadow-lg"
                  style={{
                    borderColor: active ? accent : '#e2e8f0',
                    boxShadow: active ? '0 12px 30px rgba(15,23,42,.12)' : undefined,
                  }}
                  aria-expanded={active}
                >
                  <span className="block text-sm font-extrabold text-slate-900">{categoryName(category)}</span>
                  {categoryDescription(category) && (
                    <span className="mt-2 block text-sm leading-6 text-slate-500">{categoryDescription(category)}</span>
                  )}
                </button>
              )
            })}
          </div>

          {!selectedCategory && (
            <p className="mt-8 rounded-2xl border border-dashed border-slate-300 p-6 text-sm text-slate-500">
              Pilih kategori untuk melihat pertanyaan.
            </p>
          )}

          {selectedCategory && (
            <div className="mt-8">
              <div className="mb-5 border-b border-slate-200 pb-4">
                <p className="text-xs font-bold uppercase tracking-[.16em]" style={{ color: accent }}>
                  FAQ kategori
                </p>
                <h3 className="mt-2 text-xl font-extrabold text-slate-900">{categoryName(selectedCategory)}</h3>
                {categoryDescription(selectedCategory) && (
                  <p className="mt-2 text-sm leading-6 text-slate-500">{categoryDescription(selectedCategory)}</p>
                )}
              </div>

              {selectedFaq.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-slate-300 p-6 text-sm text-slate-500">
                  FAQ pada kategori ini masih belum dimuat.
                </p>
              ) : (
                <div className="space-y-3">
                  {selectedFaq.map((item, index) => (
                    <details key={item.id_faq || index} className="group rounded-2xl border border-slate-200 bg-white p-5">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-semibold text-slate-800">
                        <span className="flex items-center gap-3">
                          <CircleHelp className="h-5 w-5 shrink-0" style={{ color: accent }} />
                          {question(item)}
                        </span>
                        <ChevronDown className="h-5 w-5 shrink-0 text-slate-400 transition group-open:rotate-180" />
                      </summary>
                      <div
                        className="news-content mt-4 pl-8 text-sm leading-7 text-slate-600"
                        dangerouslySetInnerHTML={{
                          __html: DOMPurify.sanitize(answer(item) || '<p>Jawaban belum tersedia.</p>'),
                        }}
                      />
                    </details>
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  )
}
