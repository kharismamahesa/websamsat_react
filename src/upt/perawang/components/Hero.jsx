import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section id="beranda" className="relative isolate min-h-[650px] overflow-hidden bg-[var(--upt-surface)]">
      <img
        src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=2000&q=85"
        alt="Hutan hijau dengan pepohonan tinggi"
        className="absolute inset-x-0 bottom-0 -z-20 h-[38%] w-full rounded-none object-cover object-center opacity-25 md:inset-y-0 md:left-0 md:right-auto md:h-full md:w-[49%] md:rounded-br-[10rem] md:opacity-100"
        fetchPriority="high"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[var(--upt-surface)] from-0% via-[var(--upt-surface)] via-60% to-[var(--upt-surface)]/40 md:bg-gradient-to-r md:from-[var(--upt-primary)]/10 md:via-[var(--upt-surface)]/25 md:to-[var(--upt-surface)] md:from-0% md:via-35% md:to-57%" />
      <div className="mx-auto grid min-h-[650px] max-w-7xl items-start gap-12 px-5 py-20 pb-[46%] sm:px-8 md:min-h-[640px] md:items-center md:py-20 md:pb-20 lg:grid-cols-[.95fr_1.05fr]">
        <div className="hidden lg:block" />
        <div className="max-w-2xl text-[var(--upt-ink)]">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[var(--upt-primary)]/20 bg-[var(--upt-primary)]/10 px-4 py-2 text-[10px] font-bold tracking-[.18em] text-[var(--upt-primary)]"><span className="h-2 w-2 rounded-full bg-[var(--upt-secondary)]" /> PELAYANAN PUBLIK • PERAWANG</div>
          <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">Tumbuh Bersama,<br /><span className="text-[var(--upt-primary)]">Melayani Lebih Baik.</span></h1>
          <p className="mt-6 max-w-xl text-sm leading-7 text-[var(--upt-text)] sm:text-base">Portal informasi pelayanan Samsat Perawang. Akses panduan layanan, berita, dan informasi penting secara praktis.</p>
          <div className="mt-9 flex flex-wrap gap-3"><a href="#layanan" className="inline-flex min-h-12 items-center rounded-full bg-[var(--upt-secondary)] px-6 text-sm font-extrabold text-white">Lihat Layanan <ArrowRight className="ml-3 h-4 w-4" /></a><a href="#profil" className="inline-flex min-h-12 items-center rounded-full border border-[var(--upt-primary)]/40 px-6 text-sm font-bold text-[var(--upt-primary)]">Tentang UPT</a></div>
          <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[var(--upt-primary)]/20 pt-6"><div><p className="text-[10px] font-bold tracking-[.18em] text-[var(--upt-text)]">KOMITMEN KAMI</p><p className="mt-1 text-sm font-bold text-[var(--upt-ink)]">Bertumbuh • Bersinergi • Melayani</p></div><p className="max-w-xs text-xs leading-5 text-[var(--upt-text)]">Bersama menghadirkan pelayanan publik yang semakin baik bagi masyarakat.</p></div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[var(--upt-primary)] via-[var(--upt-secondary)] to-transparent" />
    </section>
  )
}
