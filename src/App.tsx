import { useEffect, useMemo, useState } from 'react'
import { flushSync } from 'react-dom'
import {
  Briefcase,
  Check,
  Copy,
  Download,
  FileCode2,
  FileText,
  GitCompareArrows,
  Printer,
  SlidersHorizontal,
} from 'lucide-react'
import { CvDocument } from './components/CvDocument'
import { CustomizerPanel } from './components/CustomizerPanel'
import { LinkedInTab } from './components/LinkedInTab'
import { BeforeAfterTab } from './components/BeforeAfterTab'
import {
  DEFAULT_CUSTOMIZATIONS,
  type CvCustomizations,
  type Language,
  type RoleFocus,
} from './data/cvData'
import { generateAtsMarkdown } from './utils/exportMarkdown'

type ActiveTab = 'cv' | 'ats' | 'linkedin' | 'diff'

const STORAGE_KEY = 'igor-silva-cv-2026-v6'

function loadInitialCustomizations(): CvCustomizations {
  if (typeof window === 'undefined') return DEFAULT_CUSTOMIZATIONS
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? (JSON.parse(raw) as Partial<CvCustomizations>) : {}
    const params = new URLSearchParams(window.location.search)
    const focusParam = params.get('focus')
    const validFocus: RoleFocus | undefined =
      focusParam === 'consultant' || focusParam === 'backend' || focusParam === 'fullstack'
        ? focusParam
        : undefined
    return {
      ...DEFAULT_CUSTOMIZATIONS,
      ...parsed,
      ...(validFocus ? { roleFocus: validFocus } : {}),
    }
  } catch {
    return DEFAULT_CUSTOMIZATIONS
  }
}

function loadInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en'
  const params = new URLSearchParams(window.location.search)
  const langParam = params.get('lang')
  if (langParam === 'pt' || langParam === 'en') return langParam
  return 'en'
}

export default function App() {
  const [lang, setLang] = useState<Language>(loadInitialLanguage)
  const [activeTab, setActiveTab] = useState<ActiveTab>('cv')
  const [custom, setCustom] = useState<CvCustomizations>(loadInitialCustomizations)
  const [showSidebar, setShowSidebar] = useState(true)
  const [copiedAts, setCopiedAts] = useState(false)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(custom))
    } catch {
      // Ignore storage quota / private mode failures
    }
  }, [custom])

  const atsMarkdown = useMemo(() => generateAtsMarkdown(lang, custom), [lang, custom])

  const handlePrintPdf = async () => {
    flushSync(() => setActiveTab('cv'))
    const portrait = document.querySelector<HTMLImageElement>('.cv-portrait')
    await portrait?.decode().catch(() => undefined)
    window.print()
  }

  const handleDownloadMarkdown = () => {
    const blob = new Blob([atsMarkdown], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `Igor_Silva_CV_2026_${lang.toUpperCase()}.md`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleCopyAts = async () => {
    await navigator.clipboard.writeText(atsMarkdown)
    setCopiedAts(true)
    window.setTimeout(() => setCopiedAts(false), 2000)
  }

  const tabs: { id: ActiveTab; label: string; icon: typeof FileText }[] = [
    { id: 'cv', label: 'CV 2 Páginas (A4)', icon: FileText },
    { id: 'ats', label: 'Texto ATS / MD', icon: FileCode2 },
    { id: 'linkedin', label: 'LinkedIn', icon: Briefcase },
    { id: 'diff', label: 'Antes vs Agora', icon: GitCompareArrows },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Toolbar (screen only) */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between gap-3 px-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setShowSidebar((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                showSidebar
                  ? 'border-[#1E3A5F]/30 bg-[#1E3A5F]/8 text-[#1E3A5F]'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
              title="Mostrar/ocultar painel de afinação"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Afinação</span>
            </button>

            <div className="hidden md:block truncate">
              <p className="text-sm font-bold tracking-tight text-slate-900 leading-tight">
                Igor Silva · CV 2026
              </p>
              <p className="text-[11px] text-slate-500 leading-tight">
                2 páginas A4 · ATS-ready
              </p>
            </div>
          </div>

          {/* Center Tabs */}
          <nav className="flex items-center gap-1 overflow-x-auto" aria-label="Vistas do documento">
            {tabs.map((tab) => {
              const Icon = tab.icon
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              className="inline-flex rounded-md border border-slate-200 bg-slate-100 p-0.5"
              role="group"
              aria-label="Idioma do CV"
            >
              {(['en', 'pt'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`rounded px-2 py-1 text-xs font-semibold uppercase transition-colors cursor-pointer ${
                    lang === code
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              title="Descarregar versão ATS em Markdown"
            >
              <Download className="h-3.5 w-3.5" />
              <span>.md</span>
            </button>

            <a
              href={`${import.meta.env.BASE_URL}cv/Igor_Silva_CV_2026_PT.pdf`}
              className="hidden md:inline-flex items-center rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              PDF PT
            </a>
            <a
              href={`${import.meta.env.BASE_URL}cv/Igor_Silva_CV_2026_EN.pdf`}
              className="hidden md:inline-flex items-center rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              PDF EN
            </a>

            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#1E3A5F] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#162d4a] transition-colors cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Exportar PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 flex-col lg:flex-row">
        {showSidebar && (
          <CustomizerPanel
            lang={lang}
            custom={custom}
            onChange={setCustom}
            onReset={() => setCustom(DEFAULT_CUSTOMIZATIONS)}
          />
        )}

        <main className="flex-1 overflow-x-auto">
          {activeTab === 'cv' && <CvDocument lang={lang} custom={custom} />}

          {activeTab === 'ats' && (
            <div className="mx-auto max-w-3xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Versão Texto Puro / ATS ({lang.toUpperCase()})
                  </h2>
                  <p className="text-sm text-slate-600">
                    Estrutura linear sem tabelas complexas — ideal para colar em formulários Workday, Greenhouse ou Lever.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyAts}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    {copiedAts ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" /> Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> Copiar tudo
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadMarkdown}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#1E3A5F] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#162d4a] cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" /> Descarregar .md
                  </button>
                </div>
              </div>
              <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-white p-5 font-mono text-xs leading-relaxed text-slate-800 whitespace-pre-wrap">
                {atsMarkdown}
              </pre>
            </div>
          )}

          {activeTab === 'linkedin' && <LinkedInTab lang={lang} />}
          {activeTab === 'diff' && <BeforeAfterTab />}
        </main>
      </div>
    </div>
  )
}
