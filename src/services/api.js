const API_URL = (import.meta.env.VITE_SAMSAT_API_URL || '/api').replace(/\/$/, '')
const NEWS_IMAGE_BASE = 'https://bapenda.riau.go.id/uploads/berita-samsat/'
const NEWS_IMAGE_LEGACY_BASE = 'https://bapenda.riau.go.id/uploads/samsat-berita/'

export function apiAssetUrl(value) {
  if (!value || typeof value !== 'string') return ''
  if (/^https?:\/\//i.test(value)) return value
  if (value.startsWith('/uploads/berita-samsat/')) {
    return `https://bapenda.riau.go.id${value}`
  }
  if (value.startsWith('/')) return `https://bapenda.riau.go.id${value}`
  if (value.startsWith('uploads/berita-samsat/')) {
    return `https://bapenda.riau.go.id/${value}`
  }
  return `${NEWS_IMAGE_BASE}${value}`
}

export function apiAssetFallbackUrl(value) {
  if (!value || typeof value !== 'string') return ''
  if (/^https?:\/\//i.test(value)) return value
  const fileName = value.split('/').pop()
  return `${NEWS_IMAGE_LEGACY_BASE}${fileName}`
}

async function request(path, params = {}) {
  const url = new URL(`${API_URL}${path}`, window.location.origin)
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, String(value))
    }
  })

  const response = await fetch(url, {
    headers: {
      Accept: 'application/json',
    },
  })

  const payload = await response.json().catch(() => null)
  if (!response.ok) {
    const message = payload?.message || `Permintaan API gagal (${response.status}).`
    throw new Error(message)
  }
  if (!payload) throw new Error('Respons API tidak valid.')
  return payload
}

function unwrapData(payload) {
  if (payload?.data && !Array.isArray(payload.data)) return payload.data
  return payload?.data ?? payload
}

export async function getBerita(kantorId, page = 1, perPage = 10) {
  const payload = await request('/samsat/berita', {
    kantor_id: kantorId,
    page,
    per_page: perPage,
    status: 1,
  })
  const container = payload?.data && !Array.isArray(payload.data) ? payload.data : payload
  const items = Array.isArray(container?.data)
    ? container.data
    : Array.isArray(payload?.data)
      ? payload.data
      : Array.isArray(payload)
        ? payload
        : []

  const meta = payload?.meta || container?.meta || container
  return {
    items,
    pagination: {
      current: Number(meta?.current_page || page),
      last: Number(meta?.last_page || 1),
      total: Number(meta?.total || items.length),
      perPage: Number(meta?.per_page || perPage),
    },
  }
}

export async function getBeritaDetail(id, kantorId) {
  const payload = await request(`/samsat/berita/${id}`, { kantor_id: kantorId })
  return unwrapData(payload)
}

export async function getBeritaInduk(page = 1, perPage = 5) {
  const payload = await request('/samsat/berita-induk', {
    page,
    per_page: perPage,
    status: 1,
  })
  const container = payload?.data && !Array.isArray(payload.data) ? payload.data : payload
  const items = Array.isArray(container?.data)
    ? container.data
    : Array.isArray(payload?.data)
      ? payload.data
      : Array.isArray(payload)
        ? payload
        : []

  return {
    items,
    pagination: {
      current: Number(container?.current_page || page),
      last: Number(container?.last_page || 1),
      total: Number(container?.total || items.length),
    },
  }
}

export async function getLayanan(kantorId) {
  const payload = await request('/samsat/layanan')
  return Array.isArray(unwrapData(payload)) ? unwrapData(payload) : []
}

export async function getLayananDetail(id) {
  const payload = await request(`/samsat/layanan/${id}`)
  return unwrapData(payload)
}

export async function getFaqKategori() {
  const payload = await request('/samsat/faq-kategori')
  return Array.isArray(unwrapData(payload)) ? unwrapData(payload) : []
}

export async function getFaq(kategoriId) {
  const payload = await request('/samsat/faq', { id_kategori_faq: kategoriId })
  return Array.isArray(unwrapData(payload)) ? unwrapData(payload) : []
}

export async function getSurvey(idUptup) {
  const payload = await request('/survei/nilai', { id_uptup: idUptup })
  return payload?.data && !Array.isArray(payload.data) ? payload.data : payload
}
