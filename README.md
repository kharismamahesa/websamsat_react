# Web Samsat Riau

Website portal UPT Samsat Provinsi Riau berbasis React, Tailwind CSS, dan Vite. Proyek ini menyediakan halaman pilihan UPT serta website terpisah untuk setiap kantor dengan desain, warna, dan komponen yang berbeda.

## UPT yang tersedia

| Route | UPT | ID kantor |
|---|---|---:|
| `/pekanbarukota` | UPT Pekanbaru Kota | 1 |
| `/dumai` | UPT Dumai | 10 |
| `/simpangtiga` | UPT Simpang Tiga | 1992 |
| `/perawang` | UPT Perawang | 3991 |

Halaman `/` menampilkan kartu pilihan untuk keempat UPT.

## Fitur

- Desain dan komponen khusus untuk setiap UPT.
- Halaman beranda, berita, detail berita, layanan, dan detail layanan.
- Pagination berita.
- FAQ berbasis kategori dengan accordion.
- Nilai IKM dan detail demografi responden.
- Berita kantor induk Bapenda Riau.
- Responsive untuk desktop dan mobile.
- API key disimpan di server/environment, tidak diekspos ke browser.
- Gambar berita menggunakan URL resmi Bapenda Riau.

## Teknologi

- React 19
- React Router DOM
- Tailwind CSS 4
- Vite 7
- DOMPurify
- Lucide React

## Persyaratan

- Node.js 20 atau lebih baru
- npm
- API key Samsat yang valid

## Instalasi

```bash
npm install
```

Salin file environment:

```bash
cp .env.example .env
```

Isi `.env`:

```env
VITE_SAMSAT_API_URL=/api
SAMSAT_API_URL=https://bapenda.riau.go.id/api
SAMSAT_API_KEY=isi-api-key-samsat
```

`SAMSAT_API_KEY` hanya digunakan oleh proxy server dan tidak boleh ditulis dengan prefix `VITE_`.

## Menjalankan development

```bash
npm run dev
```

Buka:

```text
http://localhost:5173
```

Vite proxy akan meneruskan request `/api` ke `SAMSAT_API_URL` dan menambahkan API key secara server-side.

## Build produksi

```bash
npm run build
```

Hasil build tersedia pada folder `dist`.

Menjalankan hasil build:

```bash
npm start
```

Server produksi berjalan di:

```text
http://localhost:4173
```

Port dapat diubah melalui environment:

```env
PORT=4173
```

## Route

| Route | Halaman |
|---|---|
| `/` | Pilihan UPT |
| `/:officeSlug` | Beranda UPT |
| `/:officeSlug/berita` | Daftar berita dengan pagination |
| `/:officeSlug/berita/:id` | Detail berita |
| `/:officeSlug/layanan` | Daftar layanan lengkap |
| `/:officeSlug/layanan/:id` | Detail layanan dengan accordion |
| `/:officeSlug/faq` | Beranda UPT dengan scroll ke Pusat Bantuan |

Contoh:

```text
/pekanbarukota/berita
/dumai/layanan/1
/simpangtiga/berita/130
/perawang/layanan/8
```

## API

Base URL:

```text
https://bapenda.riau.go.id/api
```

Endpoint yang digunakan:

| Endpoint | Kegunaan |
|---|---|
| `/samsat/berita` | Berita UPT per kantor |
| `/samsat/berita/{id}` | Detail berita UPT |
| `/samsat/berita-induk` | Berita kantor induk |
| `/samsat/layanan` | Daftar layanan |
| `/samsat/layanan/{id}` | Detail layanan dan komponen |
| `/samsat/faq-kategori` | Kategori FAQ |
| `/samsat/faq` | Data FAQ |
| `/survei/nilai?id_uptup=` | Nilai IKM dan demografi responden |

Browser mengakses API melalui `/api`, sehingga API key tidak ditulis pada kode frontend.

## Struktur project

```text
src/
├── components/                 # Komponen bersama
├── config/                      # Konfigurasi kantor
├── hooks/                       # Hook API dan state
├── pages/                       # Komponen halaman bersama
├── routes/                      # Routing aplikasi
├── services/                    # Integrasi API
├── utils/                       # Formatter dan helper
└── upt/
    ├── pekanbaru/
    │   ├── components/
    │   │   └── Colors.jsx
    │   └── pages/
    ├── dumai/
    │   ├── components/
    │   │   └── Colors.jsx
    │   └── pages/
    ├── simpangtiga/
    │   ├── components/
    │   │   └── Colors.jsx
    │   └── pages/
    └── perawang/
        ├── components/
        │   └── Colors.jsx
        └── pages/
```

Setiap UPT memiliki:

- `Header`
- `Hero`
- `ContentSections`
- `Footer`
- `NewsCard`
- `HomePage`
- `NewsPage`
- `NewsDetailPage`
- `ServicesPage`
- `ServiceDetailPage`
- `Colors.jsx`

## Mengubah warna UPT

Warna setiap UPT dikonfigurasi pada:

```text
src/upt/<nama-upt>/components/Colors.jsx
```

Contoh:

```jsx
export const COLORS = {
  primary: '#1B5E20',
  secondary: '#F4B942',
  surface: '#f7faf7',
  surfaceSoft: '#eaf5ef',
  surfaceCard: '#ffffff',
  border: '#d5eadc',
  ink: '#0f2921',
  text: '#475569',
  primaryText: '#ffffff',
}
```

Perubahan warna cukup dilakukan pada file `Colors.jsx` masing-masing UPT.

## Template desain

Referensi layout HTML tersedia pada folder:

```text
template/
```

Template tersebut digunakan sebagai acuan struktur, warna, font, spacing, dan responsive layout untuk masing-masing UPT.

## Keamanan

- Jangan commit file `.env`.
- Jangan menaruh API key pada kode React atau `VITE_*`.
- Gunakan `.env.example` sebagai referensi konfigurasi.
- API key disuntikkan oleh proxy Vite atau `server.mjs`.

## Script npm

| Script | Fungsi |
|---|---|
| `npm run dev` | Menjalankan development server |
| `npm run build` | Membuat production build |
| `npm run preview` | Preview hasil build |
| `npm start` | Menjalankan `dist` melalui server produksi |

## Lisensi

Proyek internal untuk portal Samsat Provinsi Riau.
