import type { Content, Project } from './types'

/**
 * Les données venant de Firebase sont éditées à la main dans la console :
 * on les valide de façon tolérante, et on retombe sur la valeur par défaut
 * si un nœud est absent ou inexploitable.
 */

type Raw = unknown

const isObj = (v: Raw): v is Record<string, Raw> => typeof v === 'object' && v !== null && !Array.isArray(v)

/** La Realtime Database renvoie parfois un objet `{0: …, 2: …}` au lieu d'un tableau. */
export function list(v: Raw): Raw[] {
  if (Array.isArray(v)) return v.filter((x) => x != null)
  if (isObj(v)) return Object.values(v).filter((x) => x != null)
  return []
}

const str = (v: Raw, fallback = ''): string => (typeof v === 'string' ? v : typeof v === 'number' ? String(v) : fallback)

/**
 * Les anciennes images étaient hébergées sur Firebase Storage, inaccessible sur le plan
 * gratuit Spark (erreur 402) : ces URL sont ignorées. Les nouvelles images se déposent
 * dans public/images/ et se référencent en `/images/…`.
 */
const DEAD_STORAGE = 'firebasestorage.googleapis.com/v0/b/portfolio-4145c.appspot.com'

export const usableImage = (url: string): string => (url.includes(DEAD_STORAGE) ? '' : url)

const strList = (v: Raw): string[] =>
  list(v)
    .map((x) => (isObj(x) ? str(x.name ?? x.src) : str(x)))
    .filter(Boolean)

/** Ancien format : `technologies: [{ src: ".../o/react.png?..." }]` → "React" */
const legacyTechNames: Record<string, string> = {
  android: 'Android', nodejs: 'Node.js', mysql: 'MySQL', react: 'React', mongodb: 'MongoDB',
  firebase: 'Firebase', java: 'Java', htmlcss: 'HTML/CSS', sqlite: 'SQLite', angular2: 'Angular',
  vue: 'Vue.js', ruby: 'Ruby',
}

function techFromLegacy(v: Raw): string[] {
  return list(v)
    .map((t) => {
      const src = isObj(t) ? str(t.src) : str(t)
      const key = decodeURIComponent(src).match(/\/o\/(?:.*\/)?([^/?]+)\.\w+(\?|$)/)?.[1] ?? ''
      return legacyTechNames[key] ?? key
    })
    .filter(Boolean)
}

function project(v: Raw): Project | null {
  if (!isObj(v) || !str(v.title)) return null
  const stack = v.stack ? strList(v.stack) : techFromLegacy(v.technologies)
  return {
    title: str(v.title),
    description: str(v.description),
    full_description: str(v.full_description),
    year: str(v.year) || undefined,
    context: str(v.context) || undefined,
    image: usableImage(str(v.image)) || undefined,
    icon: str(v.icon) || undefined,
    screens: strList(v.screens).map(usableImage).filter(Boolean),
    stack,
    link: str(v.link) || undefined,
    repo: str(v.repo) || undefined,
  }
}

/** Fusionne champ par champ un objet distant avec la valeur par défaut. */
function mergeShallow<T extends object>(def: T, v: Raw): T {
  if (!isObj(v)) return def
  const out = { ...def } as Record<string, unknown>
  for (const [k, d] of Object.entries(def)) {
    const r = v[k]
    if (r === undefined || r === null) continue
    if (Array.isArray(d)) out[k] = list(r)
    else if (typeof d === 'string') out[k] = str(r, d)
    else out[k] = r
  }
  return out as T
}

export const normalizers: { [K in keyof Content]: (v: Raw, def: Content[K]) => Content[K] | undefined } = {
  profile: (v, def) => {
    if (!isObj(v)) return undefined
    const p = mergeShallow(def, v)
    return { ...p, avatar: usableImage(p.avatar) }
  },

  sections: (v, def) => (isObj(v) ? mergeShallow(def, v) : undefined),

  bio: (v, def) => {
    if (!isObj(v)) return undefined
    const paragraphs = strList(v.paragraphs)
    const highlights = list(v.highlights)
      .filter(isObj)
      .map((h) => ({ value: str(h.value), label: str(h.label) }))
    return {
      paragraphs: paragraphs.length ? paragraphs : def.paragraphs,
      highlights: v.highlights !== undefined ? highlights : def.highlights,
    }
  },

  experiences: (v) => {
    const items = list(v)
      .filter(isObj)
      .map((e) => ({
        role: str(e.role),
        company: str(e.company),
        location: str(e.location),
        period: str(e.period),
        duration: str(e.duration),
        type: str(e.type) || undefined,
        highlights: strList(e.highlights),
        stack: strList(e.stack),
      }))
      .filter((e) => e.role)
    return items.length ? items : undefined
  },

  stack: (v) => {
    const groups = list(v)
      .filter(isObj)
      // `data` = ancien format { name, data: [{ name, image, rating }] }
      .map((g) => ({ name: str(g.name), items: strList(g.items ?? g.data) }))
      .filter((g) => g.name && g.items.length)
    return groups.length ? groups : undefined
  },

  projects: (v) => {
    const items = list(v).map(project).filter((p): p is Project => p !== null)
    return items.length ? items : undefined
  },

  education: (v) => {
    const items = list(v)
      .filter(isObj)
      .map((e) => ({ degree: str(e.degree), school: str(e.school), period: str(e.period), note: str(e.note) || undefined }))
      .filter((e) => e.degree)
    return items.length ? items : undefined
  },

  languages: (v) => {
    const items = list(v)
      .filter(isObj)
      .map((l) => ({ name: str(l.name), level: str(l.level) }))
      .filter((l) => l.name)
    return items.length ? items : undefined
  },

  interests: (v) => {
    const items = strList(v)
    return items.length ? items : undefined
  },
}
