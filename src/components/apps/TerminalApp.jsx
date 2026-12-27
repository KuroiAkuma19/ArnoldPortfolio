import { useEffect, useRef, useState } from 'react'
import { profile, skillGroups } from '../../data/portfolio'
import { matchResumeByRole } from '../../data/resumes'
import { useWindowStore } from '../../store/useWindowStore'

const INITIAL_LINES = [
  { type: 'system', text: "Last login: " + new Date().toUTCString() + ' on ttys001' },
  { type: 'accent', text: 'Welcome to ArnoldOS v2.0 — type "help" to list available commands.' },
]

export function TerminalApp({ repositories, pinnedProjects = [] }) {
  const [lines, setLines] = useState(INITIAL_LINES)
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([])
  const [historyIdx, setHistoryIdx] = useState(-1)
  const endRef = useRef(null)
  const inputRef = useRef(null)

  const openWindow = useWindowStore((s) => s.openWindow)
  const setSelectedResumeRole = useWindowStore((s) => s.setSelectedResumeRole)
  const toggleTheme = useWindowStore((s) => s.toggleTheme)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [lines])

  const runCommand = (raw) => {
    const trimmed = raw.trim()
    if (!trimmed) return

    setHistory((prev) => [trimmed, ...prev.slice(0, 29)])
    setHistoryIdx(-1)

    const [cmd, ...args] = trimmed.split(/\s+/)
    const lower = cmd.toLowerCase()
    const argStr = args.join(' ').toLowerCase()

    const push = (entries) =>
      setLines((prev) => [...prev, { type: 'prompt', text: trimmed }, ...entries])

    switch (lower) {
      case 'help':
        push([
          { type: 'accent', text: 'Available commands:' },
          { type: 'out', text: '  whoami          — show profile summary' },
          { type: 'out', text: '  about           — read Arnold’s bio' },
          { type: 'out', text: '  skills          — list languages, frameworks & tools' },
          { type: 'out', text: '  projects        — list featured & synced projects' },
          { type: 'out', text: '  socials         — display GitHub, LinkedIn, X, email' },
          { type: 'out', text: '  resume [role]   — open role-matched resume (ai, frontend, data, qa...)' },
          { type: 'out', text: '  open <app>      — launch finder | about | resume | contact' },
          { type: 'out', text: '  theme           — toggle dark/light appearance' },
          { type: 'out', text: '  neofetch        — system & developer specs' },
          { type: 'out', text: '  ls              — list virtual desktop files' },
          { type: 'out', text: '  cat <file>      — preview README.md or contact.txt' },
          { type: 'out', text: '  clear           — clear terminal output' },
        ])
        break

      case 'clear':
        setLines([])
        break

      case 'whoami':
        push([
          { type: 'accent', text: `${profile.name} (@${profile.handle})` },
          { type: 'out', text: `${profile.role} · ${profile.location}` },
          { type: 'out', text: `${profile.education}` },
        ])
        break

      case 'about':
        push(profile.bio.map((p) => ({ type: 'out', text: p })))
        break

      case 'skills':
        push(
          skillGroups.map((g) => ({
            type: 'out',
            text: `${g.category.padEnd(20)} → ${g.skills.join(', ')}`,
          })),
        )
        break

      case 'projects': {
        const list = repositories.length > 0 ? repositories : pinnedProjects
        push([
          { type: 'accent', text: `Showing ${list.length} projects:` },
          ...list.slice(0, 12).map((p) => ({
            type: 'out',
            text: `• ${p.name.padEnd(22)} [${p.language || 'Code'}]  ${p.repo}`,
          })),
        ])
        break
      }

      case 'socials':
      case 'contact':
        push([
          { type: 'out', text: `GitHub   : ${profile.github}` },
          { type: 'out', text: `LinkedIn : ${profile.linkedin}` },
          { type: 'out', text: `X        : ${profile.x}` },
          { type: 'out', text: `Email    : ${profile.email}` },
        ])
        break

      case 'ls':
        push([
          { type: 'out', text: 'About/   Projects/   Resume.pdf   README.md   contact.txt' },
        ])
        break

      case 'cat':
        if (argStr === 'readme.md') {
          push([
            { type: 'accent', text: '# Arnold Wilson Fernandes' },
            { type: 'out', text: profile.tagline },
            { type: 'out', text: `Looking for: ${profile.lookingFor}` },
          ])
        } else if (argStr === 'contact.txt') {
          push([
            { type: 'out', text: `Email: ${profile.email}` },
            { type: 'out', text: `GitHub: ${profile.github}` },
          ])
        } else {
          push([{ type: 'error', text: `cat: ${args[0] || '(missing file)'}: No such file` }])
        }
        break

      case 'resume': {
        const match = matchResumeByRole(argStr)
        setSelectedResumeRole(match.variant.id)
        openWindow('resume')
        push([
          {
            type: 'accent',
            text: argStr
              ? `Matched “${argStr}” → opening ${match.variant.roleLabel} resume.`
              : `Opening ${match.variant.roleLabel} resume.`,
          },
        ])
        break
      }

      case 'open': {
        const target = argStr === 'projects' ? 'finder' : argStr === 'mail' ? 'contact' : argStr
        if (['finder', 'about', 'resume', 'contact', 'terminal'].includes(target)) {
          openWindow(target)
          push([{ type: 'accent', text: `Opening ${target}…` }])
        } else {
          push([{ type: 'error', text: 'Usage: open <finder | about | resume | contact>' }])
        }
        break
      }

      case 'theme':
        toggleTheme()
        push([{ type: 'accent', text: 'Toggled system appearance.' }])
        break

      case 'date':
        push([{ type: 'out', text: new Date().toString() }])
        break

      case 'neofetch':
        push([
          { type: 'accent', text: '   ___                 __   __   ____  ____' },
          { type: 'accent', text: '  / _ | _______  ___  / /__/ /  / __ \\/ __/' },
          { type: 'accent', text: ' / __ |/ __/ _ \\/ _ \\/ / _  /  / /_/ /\\ \\  ' },
          { type: 'accent', text: '/_/ |_/_/ /_//_/\\___/_/\\_,_/   \\____/___/  ' },
          { type: 'out', text: '' },
          { type: 'out', text: `Host     : ${profile.handle}.github.io/ArnoldPortfolio` },
          { type: 'out', text: 'OS       : ArnoldOS (React 19 + Vite 8 + Tailwind v4)' },
          { type: 'out', text: 'Shell    : zsh 5.9 (Interactive Portfolio)' },
          { type: 'out', text: 'WM       : Zustand + GSAP Window Manager' },
          { type: 'out', text: '3D Core  : Three.js WebGL Backdrop' },
          { type: 'out', text: `Location : ${profile.location}` },
        ])
        break

      default:
        push([{ type: 'error', text: `zsh: command not found: ${cmd}. Try "help".` }])
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      runCommand(input)
      setInput('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (history.length === 0) return
      const next = Math.min(historyIdx + 1, history.length - 1)
      setHistoryIdx(next)
      setInput(history[next])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIdx <= 0) {
        setHistoryIdx(-1)
        setInput('')
      } else {
        const next = historyIdx - 1
        setHistoryIdx(next)
        setInput(history[next])
      }
    }
  }

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="flex h-full min-h-0 flex-col bg-[#0b0f14] p-4 font-mono text-xs sm:text-[13px] leading-relaxed text-slate-200 cursor-text"
    >
      <div className="flex-1 overflow-auto space-y-1.5 pr-1">
        {lines.map((line, i) => (
          <div key={i} className="whitespace-pre-wrap break-words">
            {line.type === 'prompt' ? (
              <span>
                <span className="text-emerald-400">arnold@macos</span>
                <span className="text-slate-500"> ~ % </span>
                <span className="text-white">{line.text}</span>
              </span>
            ) : line.type === 'accent' ? (
              <span className="text-emerald-300">{line.text}</span>
            ) : line.type === 'error' ? (
              <span className="text-rose-400">{line.text}</span>
            ) : line.type === 'system' ? (
              <span className="text-slate-500">{line.text}</span>
            ) : (
              <span className="text-slate-200">{line.text}</span>
            )}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Input line */}
      <div className="mt-2 flex items-center gap-1.5 border-t border-white/10 pt-2.5">
        <span className="shrink-0 text-emerald-400">arnold@macos</span>
        <span className="shrink-0 text-slate-500">~ %</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoComplete="off"
          aria-label="Terminal command input"
          className="flex-1 bg-transparent text-white outline-none caret-emerald-400"
          placeholder="type help..."
        />
      </div>
    </div>
  )
}

export default TerminalApp
