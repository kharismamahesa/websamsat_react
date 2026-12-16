import { BarChart3, BriefcaseBusiness, GraduationCap, UserRound, UsersRound } from 'lucide-react'
import { useSurvey } from '../hooks/useSurvey'

const numberFormat = new Intl.NumberFormat('id-ID')

function formatNumber(value) {
  return numberFormat.format(Number(value || 0))
}

function DetailList({ title, icon: Icon, items, accent }) {
  return (
    <div className="rounded-2xl bg-white/90 p-4">
      <div className="flex items-center gap-2">
        <Icon className="h-4 w-4" style={{ color: accent }} />
        <h4 className="text-xs font-extrabold text-slate-900">{title}</h4>
      </div>
      <div className="mt-3 grid gap-2">
        {items.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between gap-3 text-xs">
            <span className="text-slate-500">{label}</span>
            <b className="tabular-nums text-slate-900">{formatNumber(value)}</b>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function SurveyFooterDetails({ office, accent }) {
  const { survey, status, error } = useSurvey(office.kantorId)

  if (status === 'loading') {
    return <p className="text-sm text-slate-500">Data IKM sedang dimuat...</p>
  }

  if (status === 'error' || !survey) {
    return <p className="text-sm text-slate-500">{error || 'Data IKM belum dapat dimuat.'}</p>
  }

  const demographics = survey.demographics || {}
  const gender = demographics.jenis_kelamin || {}
  const ages = demographics.usia || {}
  const education = Array.isArray(demographics.pendidikan) ? demographics.pendidikan : []
  const jobs = Array.isArray(demographics.pekerjaan) ? demographics.pekerjaan : []

  return (
    <section className="mt-10 border-t border-slate-200 pt-10" aria-labelledby={`ikm-${office.slug}`}>
      <div className="rounded-3xl p-6 text-[var(--upt-primary-text)]" style={{ backgroundColor: accent }}>
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.16em] opacity-80">Nilai IKM</p>
            <h3 id={`ikm-${office.slug}`} className="mt-2 text-lg font-extrabold">{office.name}</h3>
            <p className="mt-3 text-5xl font-black tabular-nums">{survey.skm?.ikm_value ?? '-'}</p>
            <p className="mt-2 text-sm font-semibold opacity-90">
              {survey.skm?.quality?.grade} · {survey.skm?.quality?.performance}
            </p>
          </div>
          <div className="rounded-2xl bg-white/15 px-5 py-4">
            <p className="text-xs font-bold uppercase tracking-[.14em] opacity-80">Responden</p>
            <p className="mt-2 text-3xl font-black tabular-nums">{formatNumber(survey.respondents)}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <DetailList
            title="Jenis kelamin"
            icon={UserRound}
            accent={accent}
            items={[['Laki-laki', gender.L], ['Perempuan', gender.P]]}
          />
          <DetailList
            title="Kelompok usia"
            icon={UsersRound}
            accent={accent}
            items={Object.entries(ages)}
          />
          <DetailList
            title="Pendidikan"
            icon={GraduationCap}
            accent={accent}
            items={education.map((item) => [item.pendidikan, item.jumlah])}
          />
          <DetailList
            title="Pekerjaan"
            icon={BriefcaseBusiness}
            accent={accent}
            items={jobs.map((item) => [item.pekerjaan, item.jumlah])}
          />
        </div>
      </div>
    </section>
  )
}
