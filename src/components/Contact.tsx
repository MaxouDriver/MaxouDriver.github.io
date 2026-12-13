import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react'
import { useState } from 'react'
import type { Profile } from '../content/types'
import type { SyncStatus } from '../content/useContent'
import { GithubIcon, LinkedinIcon, Reveal } from './ui'

export function Contact({ profile, title, text }: { profile: Profile; title: string; text: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const links = [
    profile.linkedin && { href: profile.linkedin, label: 'LinkedIn', icon: LinkedinIcon },
    profile.github && { href: profile.github, label: 'GitHub', icon: GithubIcon },
    profile.cv && { href: profile.cv, label: 'CV (PDF)', icon: Download },
  ].filter(Boolean) as { href: string; label: string; icon: typeof Download }[]

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-line bg-card px-6 py-14 sm:px-14 sm:py-20">
          <div
            className="pointer-events-none absolute -top-40 -right-40 size-[28rem] rounded-full bg-[#8c43ff] opacity-20 blur-3xl"
            aria-hidden
          />
          <p className="relative font-mono text-xs tracking-[0.2em] text-accent uppercase">Contact</p>
          <h2 className="relative mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">{title}</h2>
          <p className="relative mt-5 max-w-xl text-lg text-pretty text-muted">{text}</p>

          <div className="relative mt-10 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
            >
              <Mail className="size-4" />
              {profile.email}
            </a>
            <button
              type="button"
              onClick={copy}
              className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-3 text-sm text-muted transition-colors hover:text-fg"
            >
              {copied ? <Check className="size-4 text-emerald-500" /> : <Copy className="size-4" />}
              {copied ? 'Copié !' : 'Copier'}
            </button>
          </div>

          {links.length > 0 && (
            <ul className="relative mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-8">
              {links.map(({ href, label, icon: Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
                    <Icon className="size-4" />
                    {label}
                    <ArrowUpRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Reveal>
    </section>
  )
}

const statusLabel: Record<SyncStatus, string> = {
  connecting: 'Connexion à Firebase…',
  live: 'Contenu synchronisé en temps réel',
  offline: 'Hors ligne — contenu en cache',
}

export function Footer({ name, status }: { name: string; status: SyncStatus }) {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-line px-5 py-8 text-sm text-muted sm:flex-row sm:px-8">
      <p>
        © {new Date().getFullYear()} {name}
      </p>
      <p className="inline-flex items-center gap-2 font-mono text-xs" title="Les textes de ce site sont servis par Firebase Realtime Database">
        <span
          className={`size-1.5 rounded-full ${
            status === 'live' ? 'animate-pulse-dot bg-emerald-500 text-emerald-500' : status === 'offline' ? 'bg-amber-500' : 'bg-muted'
          }`}
        />
        {statusLabel[status]}
      </p>
    </footer>
  )
}
