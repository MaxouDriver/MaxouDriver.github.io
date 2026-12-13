import { GraduationCap, Heart, Languages } from 'lucide-react'
import type { Content } from '../content/types'
import { Chip, Reveal, Section } from './ui'

type Props = Pick<Content, 'education' | 'languages' | 'interests'> & { title: string }

export function Education({ education, languages, interests, title }: Props) {
  return (
    <Section id="education" eyebrow="Formation" title={title}>
      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <Reveal>
          <div className="h-full rounded-2xl border border-line bg-card p-6 sm:p-8">
            <h3 className="flex items-center gap-2 font-mono text-xs tracking-[0.15em] text-muted uppercase">
              <GraduationCap className="size-4" /> Diplômes
            </h3>
            <ul className="mt-6 divide-y divide-line">
              {education.map((e) => (
                <li key={e.degree} className="grid gap-1 py-4 first:pt-0 last:pb-0 sm:grid-cols-[7.5rem_1fr] sm:gap-6">
                  <span className="font-mono text-sm text-muted">{e.period}</span>
                  <div>
                    <p className="font-medium">{e.degree}</p>
                    <p className="text-sm text-muted">
                      {e.school}
                      {e.note && <span className="text-accent"> · {e.note}</span>}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="flex flex-col gap-4">
          <Reveal delay={80}>
            <div className="rounded-2xl border border-line bg-card p-6">
              <h3 className="flex items-center gap-2 font-mono text-xs tracking-[0.15em] text-muted uppercase">
                <Languages className="size-4" /> Langues
              </h3>
              <ul className="mt-5 space-y-3">
                {languages.map((l) => (
                  <li key={l.name} className="flex items-baseline justify-between gap-4">
                    <span className="font-medium">{l.name}</span>
                    <span className="text-right text-sm text-muted">{l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={160} className="flex-1">
            <div className="h-full rounded-2xl border border-line bg-card p-6">
              <h3 className="flex items-center gap-2 font-mono text-xs tracking-[0.15em] text-muted uppercase">
                <Heart className="size-4" /> Centres d'intérêt
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {interests.map((i) => (
                  <Chip key={i}>{i}</Chip>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
