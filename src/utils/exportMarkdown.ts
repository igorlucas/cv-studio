import { CV_CONTENT, type CvCustomizations, type Language } from '../data/cvData'

export function normalizeProfileUrl(raw: string): { display: string; href: string } | null {
  const trimmed = raw.trim()
  if (!trimmed) return null
  if (/^(javascript|data|vbscript):/i.test(trimmed)) return null
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
  try {
    const parsed = new URL(candidate)
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null
    const display = `${parsed.host.replace(/^www\./i, '')}${parsed.pathname.replace(/\/$/, '')}`
    return { display, href: parsed.toString() }
  } catch {
    return null
  }
}

export function generateAtsMarkdown(lang: Language, custom: CvCustomizations): string {
  const data = CV_CONTENT[lang]
  const linkedin = normalizeProfileUrl(custom.linkedinUrl)
  const github = normalizeProfileUrl(custom.githubUrl)
  const contactParts = [
    data.personal.location,
    data.personal.phone,
    data.personal.email,
    ...(linkedin ? [linkedin.display] : []),
    ...(github ? [github.display] : []),
  ]

  const allExperience = [...data.page1Experience(custom), ...data.page2Experience(custom)]

  const lines: string[] = [
    `# ${data.personal.name}`,
    `**${data.headlines[custom.roleFocus]}**`,
    contactParts.join(' | '),
    '',
    `## ${data.labels.summary}`,
    data.summaries[custom.roleFocus],
    '',
    ...data.pillars.map((p) => `- **${p.title}:** ${p.detail}`),
    '',
    `## ${data.labels.skills}`,
    ...data.coreSkills.map((g) => `- **${g.label}:** ${g.items}`),
    `- **${data.labels.additionalStack}:** ${data.additionalSkills}`,
    '',
    `## ${data.labels.experience}`,
  ]

  for (const job of allExperience) {
    lines.push('')
    lines.push(`### ${job.role} — ${job.company} (${job.period})`)
    lines.push(`*${job.locationOrContext}*`)
    for (const b of job.bullets) {
      lines.push(`- ${b}`)
    }
    if (job.stack) {
      lines.push(`- **${data.labels.stackPrefix}:** ${job.stack}`)
    }
  }

  lines.push('')
  lines.push(`## ${data.labels.earlierCareer}`)
  for (const item of data.earlierCareer) {
    lines.push(`- **${item.role}, ${item.organization}** (${item.period}) — ${item.summary}`)
  }

  lines.push('')
  lines.push(`## ${data.labels.education}`)
  for (const edu of data.education) {
    lines.push(`- **${edu.degree}**${edu.detail ? ` — ${edu.detail}` : ''} — ${edu.institution}`)
  }

  lines.push('')
  lines.push(`## ${data.labels.certifications}`)
  for (const cert of data.certifications) {
    lines.push(`- ${cert.name} (${cert.issuer})`)
  }

  lines.push('')
  lines.push(`## ${data.labels.languages}`)
  for (const item of data.languages) {
    lines.push(`- **${item.language}:** ${item.level}`)
  }

  return lines.join('\n')
}
