import { Building2, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Header({ office, pageMode = false }) {
  const [open, setOpen] = useState(false)
  const links = [['beranda','Beranda'],['berita','Berita'],['layanan','Layanan']]
  return (
    <>
      <div className="bg-[var(--upt-primary)] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-2.5 text-[11px] font-medium sm:px-8">
          <span className="flex min-w-0 flex-1 items-center gap-2">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--upt-secondary)]" />
            <span className="truncate">BADAN PENDAPATAN DAERAH PROVINSI RIAU</span>
          </span>
          <span className="hidden shrink-0 sm:block">Portal Informasi UPT Perawang</span>
          <Link to={`/${office.slug}#kontak`} className="shrink-0 whitespace-nowrap rounded underline decoration-white/40 underline-offset-4">Informasi kantor</Link>
        </div>
      </div>
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur"><nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link to={`/${office.slug}`} className="flex min-w-0 items-center gap-3 rounded-lg">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--upt-primary)] text-white shadow-lg shadow-[var(--upt-primary)]/20"><Building2 className="h-6 w-6" /></span>
          <span className="min-w-0"><strong className="block truncate text-sm font-extrabold tracking-tight text-slate-900">BAPENDA RIAU</strong><span className="block truncate text-[11px] font-semibold text-slate-500">{office.name}</span></span>
        </Link>
        <div className="hidden items-center gap-8 md:flex">{links.map(([id,label])=><Link key={id} to={id==='beranda'?`/${office.slug}`:id==='berita'?`/${office.slug}/berita`:`/${office.slug}/${id}`} className={`rounded text-sm font-semibold ${id==='beranda'?'text-[var(--upt-primary)]':'text-slate-600 hover:text-[var(--upt-primary)]'}`}>{label}</Link>)}</div>
        <Link to={`/${office.slug}/layanan`} className="hidden rounded-full bg-[var(--upt-primary)] px-5 py-3 text-xs font-bold text-white shadow-lg shadow-[var(--upt-primary)]/20 md:inline-flex">Jelajahi Layanan <span className="ml-2">↗</span></Link>
        <button onClick={()=>setOpen(value=>!value)} className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-slate-200 text-slate-700 md:hidden" aria-label="Buka menu navigasi">{open?<X/>:<Menu/>}</button>
      </nav>{open&&<div className="border-t border-slate-100 bg-white px-5 py-3 md:hidden">{links.map(([id,label])=><Link key={id} onClick={()=>setOpen(false)} to={id==='beranda'?`/${office.slug}`:id==='berita'?`/${office.slug}/berita`:`/${office.slug}/${id}`} className="block rounded-lg px-3 py-3 text-sm font-semibold hover:bg-[var(--upt-surface-soft)]">{label}</Link>)}</div>}</header>
    </>
  )
}
