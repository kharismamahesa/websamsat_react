import { ArrowRight } from 'lucide-react'

export default function Hero({ office }) {
  return (
    <section id="beranda" className="relative isolate min-h-[650px] overflow-hidden bg-[var(--upt-primary)]">
      <img
        src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=2000&q=85"
        alt="Suasana kota modern pada malam hari"
        className="absolute inset-y-0 right-0 -z-20 h-full w-[49%] rounded-bl-[10rem] object-cover object-center"
        fetchPriority="high"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[var(--upt-surface)] from-0% via-[var(--upt-surface)] via-40% to-[var(--upt-primary)]/35" />
      <div className="mx-auto grid min-h-[640px] max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_.95fr]">
        <div className="max-w-2xl text-[var(--upt-ink)]">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[var(--upt-primary)]/20 bg-[var(--upt-primary)]/10 px-4 py-2 text-[10px] font-bold tracking-[.18em] text-[var(--upt-primary)]">
            <span className="h-2 w-2 rounded-full bg-[var(--upt-secondary)]" /> PELAYANAN PUBLIK • KOTA PEKANBARU
          </div>
          <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Urus Pajak Kendaraan<br /><span className="text-[var(--upt-primary)]">Lebih Mudah.</span>
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
            Layanan Samsat yang informatif, mudah dijangkau, dan terus berbenah untuk memberikan pengalaman terbaik bagi masyarakat.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#layanan" className="inline-flex min-h-12 items-center rounded-full bg-[var(--upt-secondary)] px-6 text-sm font-extrabold text-[var(--upt-primary)]">Lihat Layanan <ArrowRight className="ml-3 h-4 w-4" /></a>
            <a href="#profil" className="inline-flex min-h-12 items-center rounded-full border border-[var(--upt-primary)]/40 px-6 text-sm font-bold text-[var(--upt-primary)]">Tentang UPT</a>
          </div>
          <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[var(--upt-primary)]/20 pt-6">
            <div><p className="text-[10px] font-bold tracking-[.18em] text-slate-500">KOMITMEN KAMI</p><p className="mt-1 text-sm font-bold text-slate-900">Melayani dengan sepenuh hati</p></div>
            <div className="hidden h-9 w-px bg-[var(--upt-primary)]/25 sm:block" />
            <p className="max-w-xs text-xs leading-5 text-slate-500">Bersama menghadirkan pelayanan publik yang semakin baik bagi masyarakat.</p>
          </div>
        </div>
        <div className="hidden lg:block">
          <div className="ml-auto max-w-sm rounded-3xl border border-white/70 bg-[var(--upt-primary)]/90 p-7 text-white shadow-2xl backdrop-blur-md">
            <p className="text-xs font-bold tracking-[.2em] text-white/65">PORTAL RESMI</p>
            <div className="my-6 h-px bg-white/20" />
            <p className="text-3xl font-extrabold leading-tight">{office.name}</p>
            <p className="mt-3 text-sm leading-6 text-white/75">Pusat pelayanan Samsat di kawasan perkotaan</p>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[var(--upt-primary)] via-[var(--upt-secondary)] to-transparent" />
    </section>
  )
}
