import { useState, type ReactNode } from 'react'
import { Check, Copy, Sparkles } from 'lucide-react'
import { CV_CONTENT, type Language } from '../data/cvData'

export function LinkedInTab({ lang }: { lang: Language }) {
  const { linkedin } = CV_CONTENT[lang]
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const copyText = async (key: string, text: string) => {
    await navigator.clipboard.writeText(text)
    setCopiedKey(key)
    window.setTimeout(() => setCopiedKey(null), 2000)
  }

  return (
    <div className="mx-auto max-w-3xl p-6 space-y-6">
      <div>
        <h2 className="text-lg font-bold text-slate-900">
          Upgrade de Autoridade no LinkedIn ({lang.toUpperCase()})
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Texto pronto a colar para alinhar o teu LinkedIn com a nova versão do CV — sem jargão vazio.
        </p>
      </div>

      {/* Headline */}
      <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#1E3A5F]">
            Headline Recomendada
          </h3>
          <button
            type="button"
            onClick={() => copyText('headline', linkedin.headline)}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {copiedKey === 'headline' ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" /> Copiado
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" /> Copiar
              </>
            )}
          </button>
        </div>
        <p className="text-sm font-medium text-slate-900 leading-relaxed">{linkedin.headline}</p>
      </div>

      {/* About */}
      <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#1E3A5F]">
            Secção “Sobre / About”
          </h3>
          <button
            type="button"
            onClick={() => copyText('about', linkedin.about)}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {copiedKey === 'about' ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" /> Copiado
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" /> Copiar
              </>
            )}
          </button>
        </div>
        <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-700">
          {linkedin.about}
        </pre>
      </div>

      <CopyBlock
        title="Competências (Skills)"
        copied={copiedKey === 'skills'}
        onCopy={() => copyText('skills', linkedin.skills)}
      >
        <p className="text-sm leading-relaxed text-slate-700">{linkedin.skills}</p>
      </CopyBlock>

      {linkedin.roles.map((role, index) => (
        <CopyBlock
          key={role.title}
          title={role.title}
          copied={copiedKey === `role-${index}`}
          onCopy={() => copyText(`role-${index}`, role.body)}
        >
          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-700">
            {role.body}
          </pre>
        </CopyBlock>
      ))}

      {/* Authority Proof Ideas */}
      <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#1E3A5F]" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#1E3A5F]">
            3 Movimentos Reais para Multiplicar Autoridade em 2026
          </h3>
        </div>
        <div className="space-y-3">
          {linkedin.proofIdeas.map((idea) => (
            <div key={idea.title} className="rounded-md bg-slate-50 p-3.5 border border-slate-200/70">
              <p className="text-sm font-semibold text-slate-900">{idea.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{idea.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function CopyBlock({
  title,
  copied,
  onCopy,
  children,
}: {
  title: string
  copied: boolean
  onCopy: () => void
  children: ReactNode
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#1E3A5F]">{title}</h3>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600" /> Copiado
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" /> Copiar
            </>
          )}
        </button>
      </div>
      {children}
    </div>
  )
}
