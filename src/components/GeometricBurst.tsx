import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

export type BurstKind = 'field' | 'ring'

export type GeometricBurstHandle = {
  trigger: (point: { x: number; y: number; kind?: BurstKind }) => void
}

type Fragment = {
  x: number
  y: number
  rotate: number
  width: number
  height: number
  shape: 'bar' | 'slash' | 'triangle' | 'chip' | 'rule'
  tone?: 'yellow' | 'magenta'
}

type Burst = {
  id: number
  x: number
  y: number
  kind: BurstKind
  variant: number
  compact: boolean
  duration: number
}

const MAX_ACTIVE = 4

const variants: Fragment[][] = [
  [
    { x: -54, y: -18, rotate: -28, width: 31, height: 12, shape: 'slash' },
    { x: 39, y: -34, rotate: 18, width: 33, height: 7, shape: 'bar' },
    { x: 53, y: 20, rotate: 34, width: 20, height: 17, shape: 'triangle', tone: 'yellow' },
    { x: -26, y: 38, rotate: -14, width: 27, height: 8, shape: 'rule' },
    { x: 12, y: -52, rotate: 16, width: 18, height: 24, shape: 'chip' },
    { x: -65, y: 21, rotate: -32, width: 12, height: 19, shape: 'triangle' },
    { x: 64, y: -4, rotate: 11, width: 15, height: 6, shape: 'bar' },
  ],
  [
    { x: -43, y: -39, rotate: -38, width: 24, height: 18, shape: 'chip' },
    { x: 56, y: -15, rotate: 29, width: 35, height: 8, shape: 'rule' },
    { x: 25, y: 37, rotate: -22, width: 24, height: 15, shape: 'slash', tone: 'yellow' },
    { x: -58, y: 26, rotate: 27, width: 30, height: 8, shape: 'bar' },
    { x: -7, y: -57, rotate: -17, width: 20, height: 20, shape: 'triangle' },
    { x: 61, y: 26, rotate: 40, width: 16, height: 17, shape: 'chip' },
    { x: -15, y: 51, rotate: 8, width: 20, height: 6, shape: 'rule' },
  ],
  [
    { x: -57, y: 4, rotate: -16, width: 38, height: 9, shape: 'rule' },
    { x: 33, y: -42, rotate: 36, width: 22, height: 23, shape: 'triangle' },
    { x: 59, y: 14, rotate: 17, width: 28, height: 10, shape: 'slash', tone: 'yellow' },
    { x: -20, y: 41, rotate: -31, width: 25, height: 16, shape: 'chip' },
    { x: -45, y: -39, rotate: 11, width: 18, height: 7, shape: 'bar' },
    { x: 7, y: -55, rotate: -9, width: 12, height: 24, shape: 'slash' },
    { x: 43, y: 43, rotate: 28, width: 25, height: 7, shape: 'bar' },
  ],
]

const ringFragments: Fragment[] = [
  { x: -74, y: -33, rotate: -24, width: 26, height: 5, shape: 'rule' },
  { x: 75, y: -26, rotate: 39, width: 19, height: 14, shape: 'chip', tone: 'magenta' },
  { x: -12, y: 66, rotate: 8, width: 30, height: 8, shape: 'bar' },
]

function BurstMark({ burst }: { burst: Burst }) {
  const fragments = burst.kind === 'ring' ? [...variants[burst.variant], ...ringFragments] : variants[burst.variant]
  const visible = burst.compact ? fragments.slice(0, burst.kind === 'ring' ? 5 : 4) : fragments
  const pieces = burst.compact && burst.kind === 'ring' ? [...visible, ringFragments[1]] : visible
  const duration = burst.duration / 1000

  return <div className={`burst-instance burst-instance--${burst.kind}`} style={{ left: burst.x, top: burst.y }} data-burst-kind={burst.kind}>
    <motion.span className="burst-cross" initial={{ opacity: 0, scale: .55 }} animate={{ opacity: [0, 1, 1, 0], scale: [.55, 1, 1.1, 1.15] }} transition={{ duration, times: [0, .16, .58, 1] }} />
    {pieces.map((piece, index) => <span key={`${burst.id}-${index}`} className="fragment-anchor" style={{ left: -piece.width / 2, top: -piece.height / 2, width: piece.width, height: piece.height }}>
      <motion.span
        className={`fragment-piece fragment-piece--${piece.shape}${piece.tone ? ` fragment-piece--${piece.tone}` : ''}`}
        initial={{ x: 0, y: 0, rotate: 0, opacity: 0, scale: .7 }}
        animate={{ x: [0, piece.x * .48, piece.x * .83, piece.x], y: [0, piece.y * .48, piece.y * .83, piece.y], rotate: [0, piece.rotate * .4, piece.rotate * .8, piece.rotate], opacity: [0, 1, .75, 0], scale: [.7, 1, 1, .85] }}
        transition={{ duration, times: [0, .18, .62, 1], ease: 'easeOut', delay: index * .012 }}
      />
    </span>)}
    <motion.span className="burst-label" initial={{ opacity: 0, x: -4 }} animate={{ opacity: [0, 1, 1, 0], x: [-4, 0, 4, 8] }} transition={{ duration, times: [0, .2, .58, 1] }}>
      {burst.kind === 'ring' ? 'SYS ACTIVE / 04' : burst.variant === 1 ? 'SYS ACTIVE' : 'SIGNAL 04'}
    </motion.span>
  </div>
}

const GeometricBurst = forwardRef<GeometricBurstHandle, { light?: boolean }>(function GeometricBurst({ light = false }, ref) {
  const reduceMotion = useReducedMotion()
  const [bursts, setBursts] = useState<Burst[]>([])
  const active = useRef<Burst[]>([])
  const timers = useRef(new Map<number, number>())
  const nextId = useRef(0)
  const nextVariant = useRef(0)

  useEffect(() => () => {
    timers.current.forEach(timer => window.clearTimeout(timer))
    timers.current.clear()
  }, [])

  useImperativeHandle(ref, () => ({
    trigger({ x, y, kind = 'field' }) {
      if (reduceMotion) return

      const compact = light || window.matchMedia('(max-width: 600px), (pointer: coarse)').matches
      const burst: Burst = {
        id: ++nextId.current,
        x,
        y,
        kind,
        variant: nextVariant.current++ % variants.length,
        compact,
        duration: compact ? 560 : kind === 'ring' ? 740 : 670,
      }

      if (active.current.length >= MAX_ACTIVE) {
        const oldest = active.current[0]
        window.clearTimeout(timers.current.get(oldest.id))
        timers.current.delete(oldest.id)
        active.current = active.current.slice(1)
      }

      active.current = [...active.current, burst]
      setBursts(active.current)
      const timer = window.setTimeout(() => {
        active.current = active.current.filter(item => item.id !== burst.id)
        timers.current.delete(burst.id)
        setBursts(active.current)
      }, burst.duration + 90)
      timers.current.set(burst.id, timer)
    },
  }), [light, reduceMotion])

  return <div className="burst-field" aria-hidden="true" data-active-bursts={bursts.length}>
    {bursts.map(burst => <BurstMark key={burst.id} burst={burst} />)}
  </div>
})

export default GeometricBurst
