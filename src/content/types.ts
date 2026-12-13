/**
 * Modèle de contenu du portfolio.
 * Chaque clé de `Content` correspond à un nœud à la racine de la Realtime Database
 * (ex. `profile`, `experiences`…). Un nœud absent de Firebase retombe sur
 * la valeur par défaut définie dans `defaults.ts`.
 */

export interface Profile {
  name: string
  role: string
  /** Accroche courte affichée sous le nom */
  headline: string
  location: string
  /** Laisser vide pour masquer le badge de disponibilité */
  availability: string
  email: string
  linkedin: string
  github: string
  cv: string
  /** URL d'une photo ; vide → monogramme */
  avatar: string
}

export interface Sections {
  about: string
  experience: string
  stack: string
  projects: string
  education: string
  contact: string
  contactText: string
}

export interface Bio {
  /** Paragraphes de la section « À propos » */
  paragraphs: string[]
  /** Chiffres clés affichés en cartes */
  highlights: { value: string; label: string }[]
}

export interface Experience {
  role: string
  company: string
  location: string
  period: string
  duration: string
  type?: string
  highlights: string[]
  stack: string[]
}

export interface SkillGroup {
  name: string
  items: string[]
}

export interface Project {
  title: string
  description: string
  /** HTML simple autorisé (br, b, i, a, ul, li…) */
  full_description: string
  year?: string
  context?: string
  /** Icône de la vignette (voir ProjectIcon.tsx : compass, car, lock…) */
  icon?: string
  /** Logo optionnel, prioritaire sur l'icône s'il se charge */
  image?: string
  screens: string[]
  stack: string[]
  link?: string
  repo?: string
}

export interface Education {
  degree: string
  school: string
  period: string
  note?: string
}

export interface Content {
  profile: Profile
  sections: Sections
  bio: Bio
  experiences: Experience[]
  stack: SkillGroup[]
  projects: Project[]
  education: Education[]
  languages: { name: string; level: string }[]
  interests: string[]
}
