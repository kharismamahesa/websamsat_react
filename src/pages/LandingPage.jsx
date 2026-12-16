import { ArrowUpRight, Building2, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { OFFICES } from '../config/offices'

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#f4f1ea] text-[#173f35]">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-full bg-[#173f35] text-lg font-black text-white">R</span>
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em]">UPT Bapenda Riau</p>
            <p className="text-xs text-[#60716b]">Portal Samsat Provinsi Riau</p>
          </div>
        </div>
      </header>
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-12">
        <div className="border-b border-[#173f35]/20 pb-10">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#6a756f]">Portal layanan terpadu</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-black leading-[0.96] tracking-[-0.055em] md:text-7xl">
            Temukan Samsat terdekat dari satu pintu.
          </h1>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {OFFICES.map((office, index) => (
            <Link
              key={office.slug}
              to={`/${office.slug}`}
              className="group relative overflow-hidden rounded-[2rem] border border-[#173f35]/15 bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-start justify-between">
                <span className="grid size-12 place-items-center rounded-2xl bg-[#f4f1ea]"><Building2 className="size-6" /></span>
                <span className="text-xs font-black text-[#80908a]">0{index + 1}</span>
              </div>
              <h2 className="mt-16 text-3xl font-black">{office.name}</h2>
              <p className="mt-3 flex items-center gap-2 text-sm text-[#60716b]"><MapPin className="size-4" /> {office.address}</p>
              <div className="mt-8 flex items-center justify-between border-t border-[#173f35]/10 pt-5">
                <span className="text-sm font-bold">Buka website</span>
                <span className="grid size-10 place-items-center rounded-full bg-[#173f35] text-white transition group-hover:rotate-45"><ArrowUpRight className="size-5" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
