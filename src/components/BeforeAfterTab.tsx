import { ArrowRight } from 'lucide-react'
import { BEFORE_AFTER_ROWS } from '../data/cvData'

export function BeforeAfterTab() {
  return (
    <div className="mx-auto max-w-4xl p-6 space-y-6">
      <div>
        <h2 className="text-lg font-bold text-slate-900">
          O que mudou — do CV de 5 páginas para a versão 2026
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Cada corte e reescrita foi desenhado para passar em filtros ATS e transmitir senioridade imediata a Engineering Managers e CTOs.
        </p>
      </div>

      <div className="space-y-3">
        {BEFORE_AFTER_ROWS.map((row) => (
          <div
            key={row.dimension}
            className="rounded-lg border border-slate-200 bg-white p-4 sm:p-5 space-y-3"
          >
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#1E3A5F]">
              {row.dimension}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 items-start">
              <div className="rounded-md border border-rose-200/70 bg-rose-50/50 p-3">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-rose-700 mb-1">
                  Antes
                </span>
                <p className="text-xs leading-relaxed text-slate-700">{row.before}</p>
              </div>
              <div className="hidden md:flex items-center justify-center pt-5 text-slate-400">
                <ArrowRight className="h-4 w-4" />
              </div>
              <div className="rounded-md border border-emerald-200/80 bg-emerald-50/50 p-3">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-emerald-800 mb-1">
                  Agora
                </span>
                <p className="text-xs leading-relaxed text-slate-800">{row.after}</p>
              </div>
            </div>
            <p className="text-xs text-slate-500">
              <span className="font-semibold text-slate-700">Impacto:</span> {row.whyItMatters}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
