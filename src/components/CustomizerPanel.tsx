import { CheckCircle2, RotateCcw, SlidersHorizontal } from 'lucide-react'
import type { CvCustomizations, Language, RoleFocus, WinningFraming } from '../data/cvData'

interface CustomizerPanelProps {
  lang: Language
  custom: CvCustomizations
  onChange: (next: CvCustomizations) => void
  onReset: () => void
}

const ROLE_FOCUS_OPTIONS: { value: RoleFocus; labelPt: string; descPt: string }[] = [
  {
    value: 'consultant',
    labelPt: 'Consultor Sénior & Sistemas Críticos',
    descPt: 'Equilíbrio máximo: setor público (DGT/SPMS/ERS), ERP Sofico e modernização cloud.',
  },
  {
    value: 'backend',
    labelPt: 'Backend & Cloud Sénior',
    descPt: 'Foco em .NET, Java/Quarkus, FastAPI, SQL, Kafka, Docker e Kubernetes.',
  },
  {
    value: 'fullstack',
    labelPt: 'Full-Stack Sénior',
    descPt: 'Foco em TypeScript, React, Next.js, Angular + APIs .NET / Java / Node.',
  },
]

const WINNING_FRAMING_OPTIONS: { value: WinningFraming; label: string }[] = [
  { value: 'ownership', label: 'Entrega técnica (Engineered / Built)' },
  { value: 'consultancy', label: 'Consultoria sénior (Advised / Delivered)' },
]

export function CustomizerPanel({ custom, onChange, onReset }: CustomizerPanelProps) {
  const update = <K extends keyof CvCustomizations>(key: K, value: CvCustomizations[K]) => {
    onChange({ ...custom, [key]: value })
  }

  return (
    <aside className="no-print w-full lg:w-80 xl:w-[340px] shrink-0 border-b lg:border-b-0 lg:border-r border-slate-200 bg-white">
      <div className="p-4 sm:p-5 space-y-5 lg:sticky lg:top-14 lg:max-h-[calc(100vh-3.5rem)] lg:overflow-y-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-[#1E3A5F]" />
            <h2 className="text-sm font-semibold text-slate-900">Afinação do CV</h2>
          </div>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Repor
          </button>
        </div>

        {/* Profile status */}
        <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-900">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            <span>Dados principais completos</span>
          </div>
          <p className="text-xs leading-relaxed text-emerald-800">
            LinkedIn, GitHub e datas (Winning, Ridata e SIMCo) atualizados. Ajusta abaixo a ênfase da vaga sempre que enviares para um perfil específico.
          </p>
        </div>

        {/* Personal & Dates */}
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1" htmlFor="linkedin-input">
              URL do LinkedIn
            </label>
            <input
              id="linkedin-input"
              type="text"
              value={custom.linkedinUrl}
              onChange={(e) => update('linkedinUrl', e.target.value)}
              placeholder="linkedin.com/in/igorlnsilva"
              className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#1E3A5F] focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]/15"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1" htmlFor="github-input">
              URL do GitHub
            </label>
            <input
              id="github-input"
              type="text"
              value={custom.githubUrl}
              onChange={(e) => update('githubUrl', e.target.value)}
              placeholder="github.com/igorlucas"
              className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#1E3A5F] focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]/15"
            />
          </div>

          <div className="rounded-md border border-[#1E3A5F]/20 bg-[#1E3A5F]/5 p-2.5 space-y-2">
            <p className="text-xs font-semibold text-[#1E3A5F]">Períodos na SIMCo</p>
            <p className="text-[11px] leading-snug text-slate-600">
              Cada cargo na SIMCo aparece como entrada própria, com o respetivo período à direita.
            </p>
            <div>
              <label className="block text-[11px] font-semibold text-slate-800 mb-1" htmlFor="simco-fs">
                Full Stack Developer
              </label>
              <input
                id="simco-fs"
                type="text"
                value={custom.simcoFullStackPeriod}
                onChange={(e) => update('simcoFullStackPeriod', e.target.value)}
                placeholder="2020 – 2021"
                className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#1E3A5F] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-800 mb-1" htmlFor="simco-senior">
                Senior Full Stack Developer
              </label>
              <input
                id="simco-senior"
                type="text"
                value={custom.simcoSeniorPeriod}
                onChange={(e) => update('simcoSeniorPeriod', e.target.value)}
                placeholder="2021 – 2022"
                className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#1E3A5F] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1" htmlFor="winning-dates">
                Datas Winning
              </label>
              <input
                id="winning-dates"
                type="text"
                value={custom.winningDates}
                onChange={(e) => update('winningDates', e.target.value)}
                placeholder="May 2026 – Present"
                className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#1E3A5F] focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]/15"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1" htmlFor="ridata-dates">
                Datas Ridata
              </label>
              <input
                id="ridata-dates"
                type="text"
                value={custom.ridataDates}
                onChange={(e) => update('ridataDates', e.target.value)}
                placeholder="Jan 2026 – May 2026"
                className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#1E3A5F] focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]/15"
              />
            </div>
          </div>
        </div>

        {/* Positioning Preset */}
        <div className="space-y-2">
          <span className="block text-xs font-semibold text-slate-700">
            Ênfase da vaga-alvo
          </span>
          <div className="space-y-1.5">
            {ROLE_FOCUS_OPTIONS.map((opt) => {
              const selected = custom.roleFocus === opt.value
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => update('roleFocus', opt.value)}
                  className={`w-full text-left rounded-md border p-2.5 transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#1E3A5F] bg-[#1E3A5F]/5'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <p className={`text-xs font-semibold ${selected ? 'text-[#1E3A5F]' : 'text-slate-800'}`}>
                    {opt.labelPt}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-500">{opt.descPt}</p>
                </button>
              )
            })}
          </div>
        </div>

        {/* Winning framing */}
        <div className="space-y-1.5">
          <span className="block text-xs font-semibold text-slate-700">
            Enquadramento na Winning
          </span>
          <div className="grid grid-cols-1 gap-1.5">
            {WINNING_FRAMING_OPTIONS.map((opt) => {
              const selected = custom.winningFraming === opt.value
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => update('winningFraming', opt.value)}
                  className={`rounded-md border px-2.5 py-1.5 text-left text-xs font-medium transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#1E3A5F] bg-[#1E3A5F] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Optional real metrics */}
        <div className="space-y-2.5 border-t border-slate-200 pt-4">
          <div>
            <p className="text-xs font-semibold text-slate-800">
              Métricas reais opcionais (não inventadas)
            </p>
            <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
              Se tiveres um facto concreto (ex.: equipa acompanhada, volume de migração ou meta de carga k6), acrescenta um bullet extra abaixo.
            </p>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-600 mb-1" htmlFor="metric-winning">
              Bullet extra — Winning
            </label>
            <input
              id="metric-winning"
              type="text"
              value={custom.optionalHighlightWinning}
              onChange={(e) => update('optionalHighlightWinning', e.target.value)}
              placeholder="Ex.: Designed k6 load suites validating X req/s..."
              className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#1E3A5F] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-600 mb-1" htmlFor="metric-sofico">
              Bullet extra — Sofico
            </label>
            <input
              id="metric-sofico"
              type="text"
              value={custom.optionalHighlightSofico}
              onChange={(e) => update('optionalHighlightSofico', e.target.value)}
              placeholder="Ex.: Migrated N PL/SQL procedures to PostgreSQL..."
              className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#1E3A5F] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-600 mb-1" htmlFor="metric-simco">
              Bullet extra — SIMCo
            </label>
            <input
              id="metric-simco"
              type="text"
              value={custom.optionalHighlightSimco}
              onChange={(e) => update('optionalHighlightSimco', e.target.value)}
              placeholder="Ex.: Onboarded and mentored 3 junior developers..."
              className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#1E3A5F] focus:outline-none"
            />
          </div>
        </div>
      </div>
    </aside>
  )
}
