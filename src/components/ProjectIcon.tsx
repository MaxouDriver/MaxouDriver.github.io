import {
  BarChart3, Car, Code2, Compass, Database, Flag, Gamepad2, Gauge, Globe, House, Landmark, Layers, Lock,
  MessageCircle, Monitor, Search, ShoppingCart, Smartphone, Target, Tent, Thermometer, Tractor, Wallet, Wrench,
  type LucideIcon,
} from 'lucide-react'
import type { Project } from '../content/types'
import { SafeImg } from './ui'

/**
 * Icônes disponibles pour le champ `icon` d'un projet (à saisir dans Firebase).
 * Liste volontairement fermée pour ne pas embarquer toute la bibliothèque d'icônes.
 */
export const projectIcons: Record<string, LucideIcon> = {
  compass: Compass, flag: Flag, lock: Lock, tractor: Tractor, gauge: Gauge, monitor: Monitor,
  car: Car, search: Search, target: Target, tent: Tent, landmark: Landmark, code: Code2,
  smartphone: Smartphone, globe: Globe, gamepad: Gamepad2, database: Database, chart: BarChart3,
  message: MessageCircle, wrench: Wrench, house: House, thermometer: Thermometer, cart: ShoppingCart,
  wallet: Wallet, layers: Layers,
}

const hues = [265, 200, 330, 160, 30, 290, 220]

/** Vignette d'un projet : image si elle se charge, sinon icône (ou initiale) sur un dégradé. */
export function ProjectIcon({ project, index, size = 'size-12' }: { project: Project; index: number; size?: string }) {
  const h = hues[index % hues.length]
  const Icon = project.icon ? projectIcons[project.icon] : undefined
  const tile = (
    <span
      className="grid size-full place-items-center text-xl font-semibold text-white"
      style={{ background: `linear-gradient(135deg, oklch(0.64 0.19 ${h}), oklch(0.42 0.17 ${h + 30}))` }}
    >
      {Icon ? <Icon className="size-1/2" strokeWidth={1.75} /> : project.title.charAt(0).toUpperCase()}
    </span>
  )
  return (
    <div className={`${size} shrink-0 overflow-hidden rounded-xl border border-line`}>
      <SafeImg src={project.image} alt="" className="size-full bg-white object-contain p-1.5" fallback={tile} />
    </div>
  )
}
