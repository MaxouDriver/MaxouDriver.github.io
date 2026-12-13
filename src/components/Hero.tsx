import { ArrowRight, Download, MapPin } from 'lucide-react'
import type { Profile } from '../content/types'
import { GithubIcon, LinkedinIcon, Reveal, SafeImg } from './ui'

export function Hero({ profile }: { profile: Profile }) {
  const [first, ...rest] = profile.name.split(' ')
  const initials = profile.name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="hero-bg pointer-events-none absolute inset-0" aria-hidden />
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative mx-auto flex min-h-[92svh] max-w-6xl flex-col justify-center px-5 pt-28 pb-20 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <SafeImg
              src={profile.avatar}
              alt={profile.name}
              className="size-14 rounded-2xl border border-line object-cover"
              fallback={
                <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-[#8c43ff] to-[#5b21b6] text-lg font-bold text-white shadow-lg shadow-[#8c43ff]/25">
                  {initials}
                </span>
              }
            />
            {profile.availability && (
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card/60 px-3.5 py-1.5 text-sm text-muted backdrop-blur">
                <span className="size-2 animate-pulse-dot rounded-full bg-emerald-500 text-emerald-500" />
                {profile.availability}
              </span>
            )}
          </div>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="mt-8 text-5xl leading-[0.95] font-semibold tracking-tighter sm:text-7xl lg:text-8xl">
            {first} <span className="text-muted">{rest.join(' ')}</span>
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-6 font-mono text-sm text-accent sm:text-base">{profile.role}</p>
          <p className="mt-4 max-w-2xl text-lg text-pretty text-muted sm:text-xl">{profile.headline}</p>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
            >
              Me contacter
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            {profile.cv && (
              <a
                href={profile.cv}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-card/60 px-5 py-3 text-sm font-medium backdrop-blur transition-colors hover:border-fg/30"
              >
                <Download className="size-4" />
                Télécharger mon CV
              </a>
            )}
            <div className="flex items-center gap-1 sm:ml-2">
              {profile.github && (
                <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:text-fg">
                  <GithubIcon className="size-5" />
                </a>
              )}
              {profile.linkedin && (
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:text-fg">
                  <LinkedinIcon className="size-5" />
                </a>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal delay={320}>
          <p className="mt-16 inline-flex items-center gap-2 font-mono text-xs text-muted">
            <MapPin className="size-3.5" />
            {profile.location}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
