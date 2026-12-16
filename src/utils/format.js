export function stripHtml(value = '') {
  return value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
}

export function formatDate(value) {
  if (!value) return 'Tanggal belum tersedia'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export function getNewsTitle(item) {
  return item?.judul || item?.title || 'Berita Samsat'
}

export function getNewsExcerpt(item) {
  return stripHtml(item?.ringkasan || item?.berita || item?.content || '')
}

export function getNewsDate(item) {
  return item?.created_date || item?.created_at || item?.tanggal_berita || item?.tanggal || item?.date
}
