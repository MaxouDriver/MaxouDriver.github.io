import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { Project } from '../content/types'
import { sanitizeHtml } from '../lib/sanitize'
import { ProjectIcon } from './ProjectIcon'
import { Chip, GithubIcon, Reveal, Section, useLoadable } from './ui'

function ProjectDialog({ project, index, onClose }: { project: Project; index: number; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const screens = useLoadable(project.screens)
  const html = useMemo(() => sanitizeHtml(project.full_description || project.description), [project])

  useEffect(() => {
    const d = ref.current
    d?.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  const scroll = (dir: number) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: 'smooth' })

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      className="m-auto max-h-[90svh] w-[min(56rem,calc(100vw-2rem))] overflow-hidden rounded-3xl border border-line bg-bg p-0 text-fg shadow-2xl"
      aria-labelledby="project-title"
    >
      <div className="flex max-h-[90svh] flex-col">
        <div className="flex items-center gap-4 border-b border-line p-5 sm:p-6">
          <ProjectIcon project={project} index={index} />
          <div className="min-w-0 flex-1">
            <h3 id="project-title" className="truncate text-xl font-semibold tracking-tight">
              {project.title}
            </h3>
            <p className="truncate text-sm text-muted">{project.context ?? project.description}</p>
          </div>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors hover:text-fg"
            aria-label="Fermer"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="overflow-y-auto">
          {screens.length > 0 && (
            <div className="relative border-b border-line bg-card">
              <div ref={track} className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto p-5 sm:p-6">
                {screens.map((src, i) => (
                  <img
                    key={src}
                    src={src}
                    alt={`${project.title} — capture ${i + 1}`}
                    className="h-64 w-auto shrink-0 snap-center rounded-xl border border-line object-contain sm:h-80"
                  />
                ))}
              </div>
              {screens.length > 1 && (
                <div className="absolute right-4 bottom-4 flex gap-2">
                  <button type="button" onClick={() => scroll(-1)} aria-label="Image précédente" className="grid size-9 place-items-center rounded-full border border-line bg-bg/80 backdrop-blur">
                    <ChevronLeft className="size-4" />
                  </button>
                  <button type="button" onClick={() => scroll(1)} aria-label="Image suivante" className="grid size-9 place-items-center rounded-full border border-line bg-bg/80 backdrop-blur">
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              )}
            </div>
          )}

          <div className="space-y-6 p-5 sm:p-8">
            <div className="prose-lite leading-relaxed text-pretty text-muted" dangerouslySetInnerHTML={{ __html: html }} />
            {project.stack.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </div>
            )}
            {(project.link || project.repo) && (
              <div className="flex flex-wrap gap-3">
                {project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg">
                    Voir le projet <ArrowUpRight className="size-4" />
                  </a>
                )}
                {project.repo && (
                  <a href={project.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium">
                    <GithubIcon className="size-4" /> Code source
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </dialog>
  )
}

export function Projects({ items, title }: { items: Project[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <Section id="projects" eyebrow="Projets" title={title}>
      <div className={`grid gap-4 sm:grid-cols-2 ${items.length > 4 ? 'lg:grid-cols-3' : ''}`}>
        {items.map((p, i) => (
          <Reveal key={p.title} delay={(i % 3) * 70} className="h-full">
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group flex h-full w-full flex-col rounded-2xl border border-line bg-card p-6 text-left transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-[#8c43ff]/5"
            >
              <div className="flex items-start justify-between gap-4">
                <ProjectIcon project={p} index={i} />
                <ArrowUpRight className="size-5 text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">{p.title}</h3>
              {p.context && <p className="mt-0.5 font-mono text-xs text-muted">{p.context}{p.year && ` · ${p.year}`}</p>}
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
              {p.stack.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
              )}
            </button>
          </Reveal>
        ))}
      </div>
      {open !== null && items[open] && <ProjectDialog project={items[open]} index={open} onClose={() => setOpen(null)} />}
    </Section>
  )
}
