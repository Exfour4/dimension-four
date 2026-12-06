import { useEffect, useId, useRef, useState, type PointerEvent } from 'react'
import { ArrowLeft, Pause, Play, Radio } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import '../universe.css'

const orbit = 'M 237 0 A 237 83 0 0 1 -237 0 A 237 83 0 0 1 237 0'
const orbitDuration = 19000
const signalDuration = 1180

export default function UniversePage() {
  const clip = useId()
  const orbitClip = useId()
  const reducedMotion = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const [sending, setSending] = useState(false)
  const [received, setReceived] = useState(false)
  const signal = useRef<SVGPathElement>(null)
  const satelliteTrack = useRef<SVGGElement>(null)
  const satellite = useRef<SVGCircleElement>(null)
  const pointerBounds = useRef<DOMRect | null>(null)
  const orbitAnimation = useRef<Animation | null>(null)
  const signalAnimation = useRef<Animation | null>(null)
  const satelliteAnimation = useRef<Animation | null>(null)

  useEffect(() => {
    const path = signal.current
    const track = satelliteTrack.current
    if (reducedMotion || !path || !track) return

    const length = path.getTotalLength()
    const frames = Array.from({ length: 97 }, (_, index) => {
      const point = path.getPointAtLength(length * index / 96)
      return { transform: `translate(${point.x}px, ${point.y}px)` }
    })
    const animation = track.animate(frames, { duration: orbitDuration, iterations: Infinity })
    orbitAnimation.current = animation

    return () => {
      animation.cancel()
      orbitAnimation.current = null
    }
  }, [reducedMotion])

  useEffect(() => {
    if (paused) orbitAnimation.current?.pause()
    else orbitAnimation.current?.play()
  }, [paused, reducedMotion])

  useEffect(() => () => {
    signalAnimation.current?.cancel()
    satelliteAnimation.current?.cancel()
  }, [])

  function tiltOrbit(event: PointerEvent<HTMLButtonElement>) {
    if (reducedMotion || event.pointerType === 'touch') return
    const bounds = pointerBounds.current
    if (!bounds) return

    const x = (event.clientX - bounds.left) / bounds.width - .5
    const y = (event.clientY - bounds.top) / bounds.height - .5
    const angle = Math.max(-9, Math.min(9, x * 12 - y * 6))
    event.currentTarget.style.setProperty('--orbit-tilt', `${angle}deg`)
  }

  function resetTilt(event: PointerEvent<HTMLButtonElement>) {
    pointerBounds.current = null
    event.currentTarget.style.removeProperty('--orbit-tilt')
  }

  function sendSignal() {
    const path = signal.current
    if (!path) return

    signalAnimation.current?.cancel()
    satelliteAnimation.current?.cancel()
    setSending(true)
    setReceived(false)

    const animation = reducedMotion
      ? path.animate([{ opacity: .95 }, { opacity: 0 }], { duration: 320 })
      : path.animate([
        { opacity: 1, strokeDashoffset: '12' },
        { opacity: 1, strokeDashoffset: '-88' },
      ], { duration: signalDuration })
    signalAnimation.current = animation

    if (!reducedMotion) {
      // Match the signal's leading edge to the satellite's progress along the same path.
      const elapsed = Number(orbitAnimation.current?.currentTime ?? 0)
      const progress = (elapsed % orbitDuration) / orbitDuration
      const satelliteAdvance = paused ? 0 : signalDuration / orbitDuration
      const delay = progress >= 1 - satelliteAdvance ? 0 : progress * signalDuration / (1 - satelliteAdvance)
      satelliteAnimation.current = satellite.current?.animate(
        [{ opacity: 0, r: '13px' }, { opacity: 1, r: '18px' }, { opacity: 0, r: '26px' }],
        { duration: 270, delay },
      ) ?? null
    }

    animation.onfinish = () => {
      setSending(false)
      setReceived(true)
    }
  }

  return <main className="universe-page" id="main-content" tabIndex={-1}>
    <div className="universe-poster">
      <header className="universe-copy">
        <p className="universe-kicker">03 / ORIGINAL UNIVERSE</p>
        <h1>UNIVERSE<span>.</span></h1>
        <p className="universe-status">原创世界观 <strong>建设中</strong></p>
        <p className="universe-description">角色与故事正在整理。</p>
        <Link className="universe-back" to="/"><ArrowLeft size={19} aria-hidden="true" /> 返回首页</Link>
      </header>

      <div className="universe-instrument">
        <button type="button" className="universe-planet" onClick={sendSignal} aria-labelledby="universe-signal-label"
          onPointerEnter={(event) => {
            if (event.pointerType !== 'touch') pointerBounds.current = event.currentTarget.getBoundingClientRect()
            tiltOrbit(event)
          }}
          onPointerMove={tiltOrbit} onPointerLeave={resetTilt} onPointerCancel={resetTilt}>
          <svg className="universe-graphic" data-paused={paused} viewBox="0 0 610 470" fill="none" aria-hidden="true">
            <defs>
              <clipPath id={clip}><circle cx="305" cy="235" r="130" /></clipPath>
              <clipPath id={orbitClip}>
                {/* In orbit coordinates, only the rear half of the planet hides the satellite. */}
                <path clipRule="evenodd" d="M -300 -150 H 300 V 150 H -300 Z M -130 0 A 130 130 0 0 1 130 0 Z" />
              </clipPath>
            </defs>
            <g className="universe-guides" vectorEffect="non-scaling-stroke">
              <path d="M25 235h560M305 26v418" />
              <circle cx="305" cy="235" r="171" strokeDasharray="2 7" />
              <path d="M28 73V51h22M560 51h22v22M28 397v22h22M560 419h22v-22" />
            </g>
            <g className="universe-float">
              <g className="universe-tilt">
                <g transform="translate(305 235) rotate(-24)" strokeWidth="1.5" className="universe-orbit">
                  <path d="M -237 0 A 237 83 0 0 1 237 0" strokeDasharray="5 6" />
                  <ellipse rx="248" ry="94" opacity=".38" />
                </g>
                <circle className="universe-planet-disc" cx="305" cy="235" r="130" />
                <g clipPath={`url(#${clip})`} className="universe-planet-lines">
                  <path d="M168 292 435 147M168 307 435 162M168 322 435 177M168 337 435 192M168 352 435 207M168 367 435 222" />
                  <ellipse cx="305" cy="235" rx="60" ry="130" transform="rotate(-28 305 235)" />
                  <ellipse cx="305" cy="235" rx="107" ry="130" transform="rotate(-28 305 235)" />
                </g>
                <g transform="translate(305 235) rotate(-24)">
                  <path className="universe-orbit" d="M 237 0 A 237 83 0 0 1 -237 0" strokeWidth="2.5" />
                  <g clipPath={`url(#${orbitClip})`}>
                    <path ref={signal} className="universe-signal" d={orbit} pathLength="100" />
                    <g ref={satelliteTrack} className="universe-satellite-track" transform="translate(237 0)">
                      <circle ref={satellite} className="universe-satellite-flash" r="13" />
                      <circle className="universe-satellite" r="9" />
                    </g>
                  </g>
                </g>
              </g>
            </g>
            <path className="universe-registration" d="M88 136h20m-10-10v20m406 166h20m-10-10v20" />
          </svg>
          <span id="universe-signal-label" className="universe-signal-label"><Radio size={19} aria-hidden="true" /> 点击发送信号</span>
        </button>
        <div className="universe-instrument-footer">
          <span role="status">{sending ? '信号发送中' : received ? '信号已发送' : ''}</span>
          {!reducedMotion && <button type="button" className="universe-pause" onClick={() => setPaused((current) => !current)}>
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
            {paused ? '继续动效' : '暂停动效'}
          </button>}
        </div>
      </div>
    </div>
  </main>
}
