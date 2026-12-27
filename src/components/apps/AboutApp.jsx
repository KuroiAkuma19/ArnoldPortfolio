import {
  Briefcase,
  Code2,
  ExternalLink,
  GraduationCap,
  Heart,
  MapPin,
  Sparkles,
} from 'lucide-react'
import { profile, skillGroups } from '../../data/portfolio'
import { useWindowStore } from '../../store/useWindowStore'

export function AboutApp() {
  const theme = useWindowStore((s) => s.theme)
  const openWindow = useWindowStore((s) => s.openWindow)
  const isDark = theme === 'dark'

  const cardCls = isDark
    ? 'bg-white/[0.04] border-white/10'
    : 'bg-slate-900/[0.04] border-slate-900/10'

  const mutedCls = isDark ? 'text-slate-400' : 'text-slate-500'

  return (
    <div className="p-5 sm:p-7 space-y-6">
      {/* Hero / Identity */}
      <div className={`flex flex-col sm:flex-row items-start sm:items-center gap-5 rounded-xl border p-5 ${cardCls}`}>
        <img
          src={profile.avatar}
          alt={`${profile.name} avatar`}
          className="h-20 w-20 sm:h-24 sm:w-24 rounded-xl border border-emerald-400/30 object-cover shadow-lg"
        />
        <div className="space-y-1.5 min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400 ring-1 ring-emerald-400/30">
              <Sparkles className="h-3 w-3" /> Open to opportunities
            </span>
            <span className={`inline-flex items-center gap-1 text-xs ${mutedCls}`}>
              <MapPin className="h-3.5 w-3.5" /> {profile.location}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">{profile.name}</h1>
          <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            @{profile.handle} · {profile.role}
          </p>
          <p className={`text-xs sm:text-sm pt-1 ${isDark ? 'text-emerald-200/90' : 'text-emerald-700'}`}>
            {profile.tagline}
          </p>
        </div>
        <div className="flex sm:flex-col gap-2 w-full sm:w-auto shrink-0">
          <button
            type="button"
            onClick={() => openWindow('finder')}
            className="flex-1 sm:flex-none rounded-lg bg-emerald-400 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-300 cursor-pointer"
          >
            Browse Projects
          </button>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-semibold transition ${
              isDark
                ? 'border-white/15 bg-white/5 hover:bg-white/10'
                : 'border-slate-900/15 bg-white hover:bg-slate-100'
            }`}
          >
            GitHub <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Quick Facts Grid */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className={`rounded-xl border p-4 ${cardCls}`}>
          <div className={`flex items-center gap-2 text-[11px] uppercase tracking-widest ${mutedCls}`}>
            <GraduationCap className="h-3.5 w-3.5 text-emerald-400" /> Education
          </div>
          <p className="mt-2 text-sm font-medium leading-snug">{profile.educationDetail}</p>
          <p className={`mt-0.5 text-xs ${mutedCls}`}>{profile.education}</p>
        </div>

        <div className={`rounded-xl border p-4 ${cardCls}`}>
          <div className={`flex items-center gap-2 text-[11px] uppercase tracking-widest ${mutedCls}`}>
            <Briefcase className="h-3.5 w-3.5 text-sky-400" /> Looking For
          </div>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed">{profile.lookingFor}</p>
        </div>

        <div className={`rounded-xl border p-4 ${cardCls}`}>
          <div className={`flex items-center gap-2 text-[11px] uppercase tracking-widest ${mutedCls}`}>
            <Heart className="h-3.5 w-3.5 text-rose-400" /> Interests
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {profile.interests.map((interest) => (
              <span
                key={interest}
                className={`rounded-full px-2.5 py-0.5 text-xs ${
                  isDark ? 'bg-white/10 text-slate-200' : 'bg-slate-900/10 text-slate-700'
                }`}
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bio */}
      <div className={`rounded-xl border p-5 space-y-3 ${cardCls}`}>
        <h2 className={`text-xs font-semibold uppercase tracking-widest ${mutedCls}`}>About</h2>
        <div className={`space-y-3 text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
          {profile.bio.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div className={`rounded-xl border p-5 space-y-4 ${cardCls}`}>
        <div className="flex items-center gap-2">
          <Code2 className="h-4 w-4 text-emerald-400" />
          <h2 className={`text-xs font-semibold uppercase tracking-widest ${mutedCls}`}>
            Skills &amp; Technologies
          </h2>
        </div>
        <div className="space-y-4">
          {skillGroups.map((group) => (
            <div key={group.category} className="grid gap-2 sm:grid-cols-[150px_1fr] sm:items-center">
              <p className="text-xs font-semibold">{group.category}</p>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${
                      isDark
                        ? 'border-white/10 bg-slate-900/60 text-slate-200'
                        : 'border-slate-900/10 bg-white text-slate-800'
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AboutApp
