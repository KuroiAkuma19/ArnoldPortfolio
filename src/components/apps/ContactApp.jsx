import { useState } from 'react'
import { Check, Copy, ExternalLink, Mail } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../BrandIcons'
import { profile } from '../../data/portfolio'
import { useWindowStore } from '../../store/useWindowStore'

export function ContactApp() {
  const theme = useWindowStore((s) => s.theme)
  const isDark = theme === 'dark'
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const mutedCls = isDark ? 'text-slate-400' : 'text-slate-500'

  const socials = [
    { label: 'GitHub', handle: `@${profile.handle}`, href: profile.github, icon: GitHubIcon },
    { label: 'LinkedIn', handle: 'arnoldfernandes1945', href: profile.linkedin, icon: LinkedInIcon },
    { label: 'X / Twitter', handle: '@__arnold__19', href: profile.x, icon: ExternalLink },
  ]

  return (
    <div className="p-5 sm:p-6 space-y-4">
      <div className="space-y-1">
        <p className={`text-[11px] uppercase tracking-widest ${mutedCls}`}>Get in Touch</p>
        <h2 className="text-lg font-semibold tracking-tight">
          Open to internships, collaborations &amp; developer roles.
        </h2>
      </div>

      {/* Direct Email Card */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 ${
          isDark ? 'bg-white/[0.04] border-white/10' : 'bg-slate-900/[0.04] border-slate-900/10'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
            <Mail className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className={`text-[11px] uppercase tracking-widest ${mutedCls}`}>Direct Email</p>
            <a
              href={`mailto:${profile.email}`}
              className="truncate text-sm font-semibold hover:text-emerald-400 transition"
            >
              {profile.email}
            </a>
          </div>
        </div>
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-300 cursor-pointer"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>

      {/* Social Links */}
      <div className="grid gap-2.5 sm:grid-cols-3">
        {socials.map((item) => {
          const Icon = item.icon
          return (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className={`flex items-center gap-2.5 rounded-xl border p-3 transition hover:border-emerald-400/40 ${
                isDark
                  ? 'bg-white/[0.03] border-white/10 hover:bg-white/[0.07]'
                  : 'bg-slate-900/[0.03] border-slate-900/10 hover:bg-slate-900/[0.06]'
              }`}
            >
              <Icon className="h-4 w-4 text-emerald-400 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-semibold">{item.label}</p>
                <p className={`truncate text-[11px] ${mutedCls}`}>{item.handle}</p>
              </div>
            </a>
          )
        })}
      </div>
    </div>
  )
}

export default ContactApp
