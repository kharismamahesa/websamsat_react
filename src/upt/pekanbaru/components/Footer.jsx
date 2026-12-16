import SurveyFooterDetails from '../../../components/SurveyFooterDetails'

export default function Footer({ office }) {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div><p className="text-sm font-extrabold text-slate-900">BAPENDA PROVINSI RIAU</p><p className="mt-1 text-xs text-slate-500">Portal informasi {office.name}</p></div>
          <p className="text-xs text-slate-400">© {new Date().getFullYear()} Bapenda Provinsi Riau. Seluruh hak cipta dilindungi.</p>
        </div>
        <SurveyFooterDetails office={office} accent="var(--upt-primary)" />
      </div>
    </footer>
  )
}
