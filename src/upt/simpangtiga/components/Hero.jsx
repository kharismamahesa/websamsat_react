import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section id="beranda" className="relative isolate min-h-[650px] overflow-hidden bg-[var(--upt-primary)] text-center">
      <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2000&q=85" alt="Arsitektur modern dengan garis geometris" className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_42%] opacity-[.36]" fetchPriority="high" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[var(--upt-primary)]/20 to-[var(--upt-primary)]" />
      <div className="mx-auto flex min-h-[650px] max-w-7xl flex-col items-center justify-center px-5 py-20 sm:px-8">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-current/25 bg-white/10 px-4 py-2 text-[10px] font-bold tracking-[.18em] text-[var(--upt-primary-text)]/90"><span className="h-2 w-2 rounded-full bg-[var(--upt-secondary)]" /> LAYANAN PUBLIK • SIMPANG TIGA</div>
        <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[var(--upt-primary-text)] sm:text-5xl lg:text-6xl">Pelayanan Sigap,<br /><span className="text-[var(--upt-secondary)]">Untuk Anda.</span></h1>
        <p className="mt-6 max-w-2xl text-sm leading-7 text-[var(--upt-primary-text)]/80 sm:text-base">Akses informasi pelayanan Samsat dengan lebih praktis. Temukan layanan, persyaratan, dan kabar terbaru dalam satu halaman.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3"><a href="#layanan" className="inline-flex min-h-12 items-center rounded-full bg-[var(--upt-secondary)] px-6 text-sm font-extrabold text-[var(--upt-primary)]">Lihat Layanan <ArrowRight className="ml-3 h-4 w-4" /></a><a href="#profil" className="inline-flex min-h-12 items-center rounded-full border border-white/40 px-6 text-sm font-bold text-white">Tentang UPT</a></div>
        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 border-t border-current/20 pt-6"><div><p className="text-[10px] font-bold tracking-[.18em] text-[var(--upt-primary-text)]/55">KOMITMEN KAMI</p><p className="mt-1 text-sm font-bold text-[var(--upt-primary-text)]">Sigap • Terarah • Terpercaya</p></div><p className="max-w-xs text-xs leading-5 text-[var(--upt-primary-text)]/65">Bersama menghadirkan pelayanan publik yang semakin baik bagi masyarakat.</p></div>
      </div>
      <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[var(--upt-primary)] via-[var(--upt-secondary)] to-transparent" />
    </section>
  )
}
