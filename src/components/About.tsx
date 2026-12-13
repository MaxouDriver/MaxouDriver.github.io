import type { Bio } from '../content/types'
import { Reveal, Section } from './ui'

export function About({ bio, title }: { bio: Bio; title: string }) {
  return (
    <Section id="about" eyebrow="À propos" title={title}>
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-pretty text-muted">
          {bio.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? 'text-fg' : undefined}>
              {p}
            </p>
          ))}
        </Reveal>
        <div className="grid gap-4 self-start sm:grid-cols-3 lg:grid-cols-1">
          {bio.highlights.map((h, i) => (
            <Reveal key={h.label} delay={i * 80}>
              <div className="rounded-2xl border border-line bg-card p-6">
                <p className="text-4xl font-semibold tracking-tight">{h.value}</p>
                <p className="mt-1 text-sm text-muted">{h.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
