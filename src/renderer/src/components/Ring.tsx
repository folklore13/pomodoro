import type { CSSProperties } from 'react'
import { formatClock } from '../modes'

const R = 134
const CIRC = 2 * Math.PI * R

const TICKS = Array.from({ length: 12 }, (_, i) => {
  const a = (i * 30 * Math.PI) / 180
  const inner = i % 3 === 0 ? 100 : 106
  return {
    x1: 160 + 114 * Math.sin(a),
    y1: 160 - 114 * Math.cos(a),
    x2: 160 + inner * Math.sin(a),
    y2: 160 - inner * Math.cos(a)
  }
})

interface RingProps {
  /** 0 to 1: how much of the session has passed. */
  progress: number
  color: string
  remainingMs: number
  running: boolean
  /** Diameter in pixels. The artwork scales to fit. */
  size?: number
  /** Small version for the menu bar popover: just the time and "left". */
  compact?: boolean
  status?: string
  caption?: string
}

export function Ring({
  progress,
  color,
  remainingMs,
  running,
  size = 320,
  compact = false,
  status = '',
  caption = ''
}: RingProps): React.JSX.Element {
  const smooth = running && progress > 0
  const arc: CSSProperties = {
    strokeDasharray: CIRC,
    strokeDashoffset: CIRC * (1 - progress),
    opacity: progress > 0 ? 1 : 0,
    transition: smooth ? 'stroke-dashoffset 1s linear' : 'none'
  }

  return (
    <div
      className="ring"
      style={{ width: size, height: size, ['--ring-scale' as string]: size / 320 }}
    >
      <svg width={size} height={size} viewBox="0 0 320 320" role="img" aria-label="Timer progress">
        <circle cx="164" cy="164" r={R} fill="#1B1A2E" stroke="#1B1A2E" strokeWidth="26" />
        <circle cx="160" cy="160" r={R} fill="#FFFFFF" stroke="#1B1A2E" strokeWidth="26" />
        <circle cx="160" cy="160" r={R} fill="none" stroke="#F4F6FB" strokeWidth="23" />
        <g transform="rotate(-90 160 160)">
          <circle
            cx="160"
            cy="160"
            r={R}
            fill="none"
            stroke="#1B1A2E"
            strokeWidth="26"
            strokeLinecap="round"
            style={arc}
          />
          <circle
            cx="160"
            cy="160"
            r={R}
            fill="none"
            stroke={color}
            strokeWidth="23"
            strokeLinecap="round"
            style={{
              ...arc,
              transition: smooth
                ? 'stroke-dashoffset 1s linear, stroke 0.5s ease'
                : 'stroke 0.5s ease'
            }}
          />
        </g>
        {TICKS.map((t, i) => (
          <line
            key={i}
            {...t}
            stroke="#1B1A2E"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.45"
          />
        ))}
        <g
          style={{
            transformOrigin: '160px 160px',
            transform: `rotate(${progress * 360}deg)`,
            transition: smooth ? 'transform 1s linear' : 'none'
          }}
        >
          <circle cx="160" cy="26" r="15" fill="#FFE38A" stroke="#1B1A2E" strokeWidth="1.5" />
          <circle cx="160" cy="26" r="4" fill="#1B1A2E" />
        </g>
      </svg>
      <div className="ring__center">
        {!compact && (
          <div className="chip">
            <span
              className={`chip__dot${running ? ' chip__dot--pulse' : ''}`}
              style={{ background: color }}
            />
            {status}
          </div>
        )}
        <div className="ring__time">{formatClock(remainingMs)}</div>
        <div className="ring__caption">{compact ? 'left' : caption}</div>
      </div>
    </div>
  )
}
