import { useMemo, useState } from 'react'
import { ExternalLink, Printer, Search, Sparkles } from 'lucide-react'
import {
  matchResumeByRole,
  resumeAchievements,
  resumeEducation,
  resumeExperience,
  resumeHeader,
  resumeVariants,
} from '../../data/resumes'
import { useWindowStore } from '../../store/useWindowStore'

export function ResumeApp() {
  const theme = useWindowStore((s) => s.theme)
  const selectedResumeRole = useWindowStore((s) => s.selectedResumeRole)
  const setSelectedResumeRole = useWindowStore((s) => s.setSelectedResumeRole)
  const isDark = theme === 'dark'

  const [roleQuery, setRoleQuery] = useState('')

  const matchResult = useMemo(() => {
    if (roleQuery.trim()) {
      return matchResumeByRole(roleQuery)
    }
    const chosen = resumeVariants.find((v) => v.id === selectedResumeRole) || resumeVariants[6]
    return { variant: chosen, matchedKeyword: null, score: 0 }
  }, [roleQuery, selectedResumeRole])

  const activeResume = matchResult.variant
  const mutedCls = isDark ? 'text-slate-400' : 'text-slate-500'

  return (
    <div className="p-4 sm:p-6 space-y-4">
      {/* Smart Role Matcher Controls (hidden when printing) */}
      <div className="print:hidden space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className={`text-[11px] uppercase tracking-widest ${mutedCls}`}>
              Role-Tailored Resume Matcher
            </p>
            <p className="text-sm font-semibold">{activeResume.fileName}</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                isDark
                  ? 'border-white/15 bg-white/5 hover:bg-white/10'
                  : 'border-slate-900/15 bg-white hover:bg-slate-100'
              }`}
            >
              <Printer className="h-3.5 w-3.5" /> Print / Save PDF
            </button>
            <a
              href={resumeHeader.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-3 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-emerald-300"
            >
              LinkedIn <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Search / role input */}
        <div className="relative">
          <Search className={`pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 ${mutedCls}`} />
          <input
            type="text"
            value={roleQuery}
            onChange={(e) => setRoleQuery(e.target.value)}
            placeholder="Which role are you hiring for? (e.g. Frontend, AI Agent, Data Analyst, QA, Security, Full-Stack…)"
            aria-label="Enter a role to match the best resume"
            className={`w-full rounded-lg border py-2.5 pl-9 pr-4 text-xs sm:text-sm outline-none transition focus:border-emerald-400/70 ${
              isDark
                ? 'bg-white/[0.05] border-white/15 text-slate-100 placeholder:text-slate-500'
                : 'bg-white border-slate-900/15 text-slate-900 placeholder:text-slate-400'
            }`}
          />
        </div>

        {/* Match badge */}
        {roleQuery.trim() && (
          <div className="flex items-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
            <span className={isDark ? 'text-emerald-200' : 'text-emerald-800'}>
              Best match for <strong>“{roleQuery.trim()}”</strong>:{' '}
              <strong>{activeResume.roleLabel}</strong>
              {matchResult.matchedKeyword ? ` (matched “${matchResult.matchedKeyword}”)` : ' (general fit)'}
            </span>
          </div>
        )}

        {/* Quick role selector chips */}
        <div className="flex flex-wrap gap-1.5">
          {resumeVariants.map((variant) => {
            const isSelected = activeResume.id === variant.id
            return (
              <button
                key={variant.id}
                type="button"
                onClick={() => {
                  setRoleQuery('')
                  setSelectedResumeRole(variant.id)
                }}
                className={`rounded-full px-3 py-1 text-[11px] font-medium transition cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-400 text-slate-950 shadow-sm'
                    : isDark
                      ? 'bg-white/[0.06] text-slate-300 hover:bg-white/[0.12]'
                      : 'bg-slate-900/[0.06] text-slate-700 hover:bg-slate-900/[0.12]'
                }`}
              >
                {variant.shortLabel}
              </button>
            )
          })}
        </div>
      </div>

      {/* Printable Resume Sheet (faithful to Arnold's uploaded PDF layout) */}
      <article className="resume-print-sheet mx-auto max-w-[820px] rounded-xl border border-slate-200 bg-white p-6 sm:p-10 text-slate-900 shadow-xl space-y-4">
        <header className="text-center space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
            {resumeHeader.name}
          </h1>
          <p className="text-[11px] sm:text-xs text-slate-700">
            {resumeHeader.location} | Phone: {resumeHeader.phone} | Email:{' '}
            <a href={`mailto:${resumeHeader.email}`} className="underline decoration-slate-400">
              {resumeHeader.email}
            </a>
          </p>
          <p className="text-[11px] sm:text-xs text-slate-700">
            GitHub:{' '}
            <a href={resumeHeader.githubUrl} target="_blank" rel="noreferrer" className="underline decoration-slate-400">
              {resumeHeader.githubDisplay}
            </a>{' '}
            | LinkedIn:{' '}
            <a href={resumeHeader.linkedinUrl} target="_blank" rel="noreferrer" className="underline decoration-slate-400">
              {resumeHeader.linkedinDisplay}
            </a>
          </p>
        </header>

        <section className="space-y-1">
          <h2 className="border-b border-slate-900 pb-0.5 text-[11px] font-bold uppercase tracking-wide text-slate-950">
            Summary
          </h2>
          <p className="text-xs leading-relaxed text-slate-800">{activeResume.summary}</p>
        </section>

        <section className="space-y-1.5">
          <h2 className="border-b border-slate-900 pb-0.5 text-[11px] font-bold uppercase tracking-wide text-slate-950">
            Education
          </h2>
          <div className="flex items-start justify-between gap-2 text-xs">
            <div>
              <p className="font-bold text-slate-950">{resumeEducation.institution}</p>
              <p className="text-slate-700">{resumeEducation.degree}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="font-bold text-slate-950">
                {activeResume.educationPeriod || resumeEducation.period}
              </p>
              <p className="font-bold text-slate-950">{resumeEducation.cgpa}</p>
            </div>
          </div>
          <div className="space-y-0.5 pt-0.5 text-xs text-slate-800">
            <div className="flex justify-between gap-2">
              <span>Higher Secondary Certificate</span>
              <span className="font-bold text-slate-950">{resumeEducation.hsc}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span>Secondary School Certificate</span>
              <span className="font-bold text-slate-950">{resumeEducation.ssc}</span>
            </div>
          </div>
        </section>

        <section className="space-y-1">
          <h2 className="border-b border-slate-900 pb-0.5 text-[11px] font-bold uppercase tracking-wide text-slate-950">
            Technical Skills and Soft Skills
          </h2>
          <div className="space-y-0.5 text-xs text-slate-800">
            {activeResume.skills.map((skill) => (
              <p key={skill.label}>
                <span className="font-bold text-slate-950">{skill.label}:</span> {skill.value}
              </p>
            ))}
          </div>
        </section>

        <section className="space-y-2">
          <h2 className="border-b border-slate-900 pb-0.5 text-[11px] font-bold uppercase tracking-wide text-slate-950">
            Experience
          </h2>
          {resumeExperience.map((exp, idx) => (
            <div key={exp.title} className="space-y-0.5 text-xs">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-bold text-slate-950">
                  {idx + 1}. {exp.title}
                </p>
                <span className="font-semibold text-slate-900">{exp.meta}</span>
              </div>
              <ul className="list-disc space-y-0.5 pl-5 text-slate-800 leading-snug">
                {exp.bullets.map((bullet, bIdx) => (
                  <li key={bIdx}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="space-y-2">
          <h2 className="border-b border-slate-900 pb-0.5 text-[11px] font-bold uppercase tracking-wide text-slate-950">
            Projects
          </h2>
          {activeResume.projects.map((project, idx) => (
            <div key={project.name} className="space-y-0.5 text-xs">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-bold text-slate-950">
                  {idx + 1}. {project.name}
                </p>
                <span className="font-semibold text-slate-900">{project.date}</span>
              </div>
              <p className="text-slate-700">Technologies: {project.tech}</p>
              <ul className="list-disc space-y-0.5 pl-5 text-slate-800 leading-snug">
                {project.bullets.map((bullet, bIdx) => (
                  <li key={bIdx}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="space-y-1">
          <h2 className="border-b border-slate-900 pb-0.5 text-[11px] font-bold uppercase tracking-wide text-slate-950">
            Achievements
          </h2>
          <div className="space-y-1 text-xs text-slate-800 leading-snug">
            {resumeAchievements.map((item) => (
              <p key={item.title}>
                <span className="font-bold text-slate-950">{item.title}</span> {item.detail}
              </p>
            ))}
          </div>
        </section>
      </article>
    </div>
  )
}

export default ResumeApp
