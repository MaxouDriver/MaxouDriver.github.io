import type { SkillGroup } from '../content/types'
import { Reveal, Section } from './ui'

/** Le premier groupe occupe 2 colonnes ; le dernier comble la fin de ligne pour éviter les trous. */
function spanClass(i: number, n: number) {
  if (i === 0) return 'sm:col-span-2'
  if (i !== n - 1) return ''
  const cells = n + 1
  const sm = cells % 2 === 1 ? 'sm:col-span-2' : ''
  const lgRest = cells % 3
  const lg = lgRest === 0 ? 'lg:col-span-1' : lgRest === 1 ? 'lg:col-span-3' : 'lg:col-span-2'
  return `${sm} ${lg}`
}

export function Stack({ groups, title }: { groups: SkillGroup[]; title: string }) {
  return (
    <Section id="stack" eyebrow="Stack" title={title}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g, i) => (
          <Reveal key={g.name} delay={(i % 3) * 80} className={spanClass(i, groups.length)}>
            <div className="group h-full rounded-2xl border border-line bg-card p-6 transition-colors hover:border-accent/40">
              <h3 className="font-mono text-xs tracking-[0.15em] text-muted uppercase">{g.name}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((item, j) => (
                  <li
                    key={item}
                    className={`rounded-lg border px-3 py-1.5 text-sm ${
                      i === 0 && j < 3 ? 'border-transparent bg-accent-soft font-medium text-accent' : 'border-line'
                    }`}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
