export const OFFICES = [
  {
    slug: 'pekanbarukota',
    name: 'UPT Pekanbaru Kota',
    kantorId: 1,
    address: 'Jl. Sudirman, Pekanbaru',
    phone: '(0761) 000000',
  },
  {
    slug: 'dumai',
    name: 'UPT Dumai',
    kantorId: 10,
    address: 'Jl. Hang Tuah, Dumai',
    phone: '(0765) 000000',
  },
  {
    slug: 'simpangtiga',
    name: 'UPT Simpang Tiga',
    kantorId: 1992,
    address: 'Simpang Tiga, Kabupaten Kampar',
    phone: '(0761) 000000',
  },
  {
    slug: 'perawang',
    name: 'UPT Perawang',
    kantorId: 3991,
    address: 'Perawang, Kabupaten Siak',
    phone: '(0761) 000000',
  },
]

export function getOffice(slug) {
  return OFFICES.find((office) => office.slug === slug)
}
