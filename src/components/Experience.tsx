import type { Experience as Exp } from '../content/types'
import { Chip, Reveal, Section } from './ui'

export function Experience({ items, title }: { items: Exp[]; title: string }) {
  return (
    <Section id="experience" eyebrow="Expérience" title={title}>
      <ol className="relative border-l border-line">
        {items.map((e, i) => (
          <li key={`${e.company}-${e.period}`} className="relative pb-14 pl-8 last:pb-0 sm:pl-12">
            <span
              className={`absolute top-1.5 -left-[7px] size-3.5 rounded-full border-2 border-bg ${
                i === 0 ? 'bg-[#8c43ff] ring-4 ring-accent-soft' : 'bg-muted/50'
              }`}
              aria-hidden
            />
            <Reveal>
              <div className="grid gap-4 lg:grid-cols-[13rem_1fr] lg:gap-10">
                <div className="font-mono text-sm text-muted">
                  <p className="text-fg">{e.period}</p>
                  <p>{e.duration}</p>
                  {e.type && <p className="mt-2"><Chip accent>{e.type}</Chip></p>}
                </div>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                    {e.role} <span className="text-muted">· {e.company}</span>
                  </h3>
                  <p className="mt-1 text-sm text-muted">{e.location}</p>
                  <ul className="mt-5 space-y-2.5 text-muted">
                    {e.highlights.map((h) => (
                      <li key={h} className="flex gap-3 leading-relaxed">
                        <span className="mt-2.5 size-1 shrink-0 rounded-full bg-accent" aria-hidden />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  {e.stack.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {e.stack.map((s) => (
                        <Chip key={s}>{s}</Chip>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
