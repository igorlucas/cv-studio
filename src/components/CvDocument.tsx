import portrait from '../assets/igor-silva-portrait.jpg'
import { CV_CONTENT, type CvCustomizations, type ExperienceItem, type Language } from '../data/cvData'
import { normalizeProfileUrl } from '../utils/exportMarkdown'

interface CvDocumentProps {
  lang: Language
  custom: CvCustomizations
}

function SectionHeading({ children }: { children: string }) {
  return (
    <div className="mb-2 flex items-center gap-2.5 border-b border-slate-300 pb-1">
      <h2 className="text-[10.5px] font-bold uppercase tracking-[0.04em] text-[#1E3A5F]">
        {children}
      </h2>
    </div>
  )
}

function ExperienceBlock({
  job,
  stackPrefix,
  compact = false,
}: {
  job: ExperienceItem
  stackPrefix: string
  compact?: boolean
}) {
  return (
    <article className={compact ? 'mb-2.5 last:mb-0' : 'mb-3.5 last:mb-0'}>
      <div className="flex items-baseline justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <h3 className="text-[12px] font-bold text-slate-900">{job.role}</h3>
          <span className="text-[11.5px] font-semibold text-[#1E3A5F]">· {job.company}</span>
        </div>
        <span className="cv-tabular shrink-0 text-[10.2px] font-semibold text-slate-600">
          {job.period}
        </span>
      </div>
      <p className="mt-0.5 text-[9.8px] font-medium text-slate-500">{job.locationOrContext}</p>
      <ul
        className={`mt-1 ${compact ? 'space-y-0.5' : 'space-y-1.5'} pl-3.5 text-[10.2px] leading-[1.42] text-slate-700 list-disc marker:text-[#1E3A5F]`}
      >
        {job.bullets.map((bullet, idx) => (
          <li key={idx} className="pl-0.5">
            {bullet}
          </li>
        ))}
      </ul>
      {job.stack && (
        <p className="mt-1 text-[9.3px] leading-[1.34] text-slate-500">
          <span className="font-semibold text-slate-700">{stackPrefix}:</span> {job.stack}
        </p>
      )}
    </article>
  )
}

export function CvDocument({ lang, custom }: CvDocumentProps) {
  const data = CV_CONTENT[lang]
  const linkedin = normalizeProfileUrl(custom.linkedinUrl)
  const github = normalizeProfileUrl(custom.githubUrl)
  const page1Jobs = data.page1Experience(custom)
  const page2Jobs = data.page2Experience(custom)
  const headline = data.headlines[custom.roleFocus]
  const summary = data.summaries[custom.roleFocus]

  return (
    <div className="cv-pages-wrapper flex flex-col items-center gap-6 py-6">
      {/* PAGE 1 */}
      <section className="cv-sheet rounded-sm border border-slate-200/90 shadow-md">
        <div>
          {/* Top Accent Rule */}
          <div className="mb-3.5 h-[3px] w-full bg-[#1E3A5F]" />

          {/* Header */}
          <header className="mb-4 grid grid-cols-[21mm_minmax(0,1fr)] items-center gap-4">
            <img
              src={portrait}
              alt=""
              width={480}
              height={480}
              className="cv-portrait block size-[21mm] rounded-[3px] object-cover"
            />
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h1 className="text-[24px] font-bold tracking-[-0.025em] text-slate-950 leading-none">
                  {data.personal.name}
                </h1>
                <span className="text-[10px] font-semibold uppercase tracking-[0.04em] text-slate-500">
                  {data.personal.location}
                </span>
              </div>
              <p className="mt-1.5 text-[11.5px] font-semibold text-[#1E3A5F] leading-snug">
                {headline}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-slate-600">
                <a
                  href={`mailto:${data.personal.email}`}
                  className="text-slate-700 hover:text-[#1E3A5F] underline-offset-2 hover:underline"
                >
                  {data.personal.email}
                </a>
                <span className="text-slate-300">•</span>
                <a
                  href={`tel:${data.personal.phone.replace(/\s+/g, '')}`}
                  className="cv-tabular text-slate-700 hover:text-[#1E3A5F]"
                >
                  {data.personal.phone}
                </a>
                {linkedin && (
                  <>
                    <span className="text-slate-300">•</span>
                    <a
                      href={linkedin.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#1E3A5F] font-medium underline-offset-2 hover:underline"
                    >
                      {linkedin.display}
                    </a>
                  </>
                )}
                {github && (
                  <>
                    <span className="text-slate-300">•</span>
                    <a
                      href={github.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#1E3A5F] font-medium underline-offset-2 hover:underline"
                    >
                      {github.display}
                    </a>
                  </>
                )}
              </div>
            </div>
          </header>

          {/* Executive Summary */}
          <div className="mb-4">
            <SectionHeading>{data.labels.summary}</SectionHeading>
            <p className="text-[10.5px] leading-[1.5] text-slate-700">{summary}</p>
            <div className="mt-3 grid grid-cols-3 gap-2.5">
              {data.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-[3px] border border-slate-200 bg-slate-50/70 px-2.5 py-2"
                >
                  <p className="text-[9.6px] font-bold text-[#1E3A5F] leading-snug">
                    {pillar.title}
                  </p>
                  <p className="mt-0.5 text-[9px] leading-[1.35] text-slate-600">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Profile */}
          <div className="mb-4">
            <SectionHeading>{data.labels.skills}</SectionHeading>
            <div className="grid grid-cols-[136px_1fr] gap-y-1.5 gap-x-3 text-[10.2px] leading-[1.4]">
              {data.coreSkills.map((group) => (
                <div key={group.label} className="contents">
                  <span className="font-semibold text-slate-900">{group.label}</span>
                  <span className="text-slate-700">{group.items}</span>
                </div>
              ))}
              <div className="contents">
                <span className="font-semibold text-slate-500 pt-0.5">
                  {lang === 'en' ? 'Also Experienced' : 'Complementar'}
                </span>
                <span className="text-slate-600 pt-0.5 text-[9.8px]">{data.additionalSkills}</span>
              </div>
            </div>
          </div>

          {/* Experience — Part 1 */}
          <div>
            <SectionHeading>{data.labels.experience}</SectionHeading>
            {page1Jobs.map((job) => (
              <ExperienceBlock key={job.id} job={job} stackPrefix={data.labels.stackPrefix} />
            ))}
          </div>
        </div>

        {/* Page 1 Footer */}
        <footer className="mt-3 flex items-center justify-between border-t border-slate-200 pt-2 text-[9px] text-slate-400">
          <span>
            {data.personal.name} · {data.personal.location} · {data.personal.phone} ·{' '}
            {data.personal.email}
          </span>
          <span className="cv-tabular">{data.labels.pageOf(1, 2)}</span>
        </footer>
      </section>

      {/* PAGE 2 */}
      <section className="cv-sheet rounded-sm border border-slate-200/90 shadow-md">
        <div>
          {/* Running Header */}
          <div className="mb-3.5 flex items-baseline justify-between gap-3 border-b border-slate-200 pb-2">
            <div className="flex items-baseline gap-1.5 min-w-0">
              <span className="text-[11.5px] font-bold tracking-tight text-slate-900 shrink-0">
                {data.personal.name}
              </span>
              <span className="text-[10px] text-slate-300">—</span>
              <span className="text-[9.8px] font-medium text-[#1E3A5F] truncate">{headline}</span>
            </div>
            <span className="cv-tabular shrink-0 text-[9.5px] text-slate-500">
              {data.personal.email}
            </span>
          </div>

          {/* Experience — Part 2 */}
          <div className="mb-4">
            <SectionHeading>{data.labels.experienceContinued}</SectionHeading>
            {page2Jobs.map((job) => (
              <ExperienceBlock
                key={job.id}
                job={job}
                stackPrefix={data.labels.stackPrefix}
                compact
              />
            ))}
          </div>

          {/* Earlier Career */}
          <div className="mb-4">
            <SectionHeading>{data.labels.earlierCareer}</SectionHeading>
            <div className="space-y-1.5">
              {data.earlierCareer.map((item) => (
                <div
                  key={`${item.organization}-${item.period}`}
                  className="flex items-baseline justify-between gap-3 text-[10px] leading-[1.38]"
                >
                  <p className="text-slate-700">
                    <span className="font-semibold text-slate-900">{item.role}</span>,{' '}
                    <span className="font-medium text-[#1E3A5F]">{item.organization}</span> —{' '}
                    {item.summary}
                  </p>
                  <span className="cv-tabular shrink-0 text-[9.5px] font-medium text-slate-500">
                    {item.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Grid: Education + Languages | Certifications */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <SectionHeading>{data.labels.education}</SectionHeading>
              <div className="space-y-2 mb-3.5">
                {data.education.map((edu) => (
                  <div key={edu.degree}>
                    <p className="text-[10.4px] font-semibold text-slate-900 leading-snug">
                      {edu.degree}
                    </p>
                    {edu.detail && (
                      <p className="text-[9.8px] font-medium text-slate-700">{edu.detail}</p>
                    )}
                    <p className="text-[9.8px] text-slate-600">{edu.institution}</p>
                  </div>
                ))}
              </div>

              <SectionHeading>{data.labels.languages}</SectionHeading>
              <div className="space-y-1 text-[10.2px]">
                {data.languages.map((item) => (
                  <p key={item.language} className="text-slate-700">
                    <span className="font-semibold text-slate-900">{item.language}:</span>{' '}
                    {item.level}
                  </p>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading>{data.labels.certifications}</SectionHeading>
              <ul className="space-y-1.5 text-[10.2px] leading-[1.38] text-slate-700">
                {data.certifications.map((cert) => (
                  <li key={cert.name} className="flex flex-col">
                    <span className="font-semibold text-slate-900">{cert.name}</span>
                    <span className="text-[9.5px] text-slate-500">{cert.issuer}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Page 2 Footer */}
        <footer className="mt-3 flex items-center justify-between border-t border-slate-200 pt-2 text-[9px] text-slate-400">
          <span>
            {data.personal.name} · {data.personal.location} · {data.personal.phone} ·{' '}
            {data.personal.email}
          </span>
          <span className="cv-tabular">{data.labels.pageOf(2, 2)}</span>
        </footer>
      </section>
    </div>
  )
}
