import type { CSSProperties } from 'react'

export type PomPose = 'wave' | 'cheer' | 'study' | 'mug' | 'hug' | 'gear' | 'peek' | 'face'
export type PomMood = 'smile' | 'joy' | 'content' | 'wink'

interface PomProps {
  pose?: PomPose
  mood?: PomMood
  /** Width in pixels. */
  size?: number
  style?: CSSProperties
}

const VIEW_BOXES: Partial<Record<PomPose, [number, number, number, number]>> = {
  face: [30, 4, 100, 106],
  peek: [10, 0, 140, 128]
}

/** Pom, the chibi mascot. Drawn as SVG so every pose and mood stays crisp at any size. */
export function Pom({
  pose = 'wave',
  mood = 'smile',
  size = 160,
  style
}: PomProps): React.JSX.Element {
  const v = VIEW_BOXES[pose] ?? [0, 0, 160, 190]
  const w = size
  const h = Math.round((size * v[3]) / v[2])
  const vb = v.join(' ')

  const hasBody = pose !== 'face' && pose !== 'peek'
  const sitting = pose === 'mug' || pose === 'hug' || pose === 'gear'
  const bodyClass = pose === 'cheer' ? 'p-jump' : hasBody ? 'p-breathe' : ''
  const legsStand = pose === 'wave' || pose === 'study'
  const legsJump = pose === 'cheer'
  const legsSit = sitting
  const eyesOpen = mood === 'smile' || mood === 'wink'
  const eyesOpenR = mood === 'smile'
  const eyesArchL = mood === 'joy'
  const eyesArchR = mood === 'joy' || mood === 'wink'
  const eyesRest = mood === 'content'
  const mouthSmile = mood === 'smile' || mood === 'content'
  const mouthOpen = mood === 'joy'
  const mouthCat = mood === 'wink'
  const pWave = pose === 'wave'
  const pCheer = pose === 'cheer'
  const pStudy = pose === 'study'
  const pMug = pose === 'mug'
  const pHug = pose === 'hug'
  const pGear = pose === 'gear'
  const pPeek = pose === 'peek'

  return (
    <svg
      width={w}
      height={h}
      viewBox={vb}
      role="img"
      aria-label="Pom, the chibi mascot"
      style={{ overflow: 'visible', display: 'block', ...style }}
    >
      {hasBody && (
        <>
          <ellipse cx="80" cy="182" rx="32" ry="4.5" fill="#1B1A2E" opacity="0.12" />
        </>
      )}

      <g className={bodyClass}>
        {legsStand && (
          <>
            <path
              d="M70 156 L68 172"
              stroke="#1B1A2E"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M90 156 L92 172"
              stroke="#1B1A2E"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M70 156 L68 172"
              stroke="#FFE0C8"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M90 156 L92 172"
              stroke="#FFE0C8"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <ellipse
              cx="66"
              cy="176"
              rx="11"
              ry="6"
              fill="#A8E6C3"
              stroke="#1B1A2E"
              strokeWidth="2"
            />
            <ellipse
              cx="94"
              cy="176"
              rx="11"
              ry="6"
              fill="#A8E6C3"
              stroke="#1B1A2E"
              strokeWidth="2"
            />
          </>
        )}
        {legsJump && (
          <>
            <path
              d="M68 158 L56 170"
              stroke="#1B1A2E"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M92 158 L104 170"
              stroke="#1B1A2E"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M68 158 L56 170"
              stroke="#FFE0C8"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M92 158 L104 170"
              stroke="#FFE0C8"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <ellipse
              cx="51"
              cy="174"
              rx="11"
              ry="6"
              fill="#A8E6C3"
              stroke="#1B1A2E"
              strokeWidth="2"
              transform="rotate(-20 51 174)"
            />
            <ellipse
              cx="109"
              cy="174"
              rx="11"
              ry="6"
              fill="#A8E6C3"
              stroke="#1B1A2E"
              strokeWidth="2"
              transform="rotate(20 109 174)"
            />
          </>
        )}
        {legsSit && (
          <>
            <path
              d="M66 158 L46 168"
              stroke="#1B1A2E"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M94 158 L114 168"
              stroke="#1B1A2E"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M66 158 L46 168"
              stroke="#FFE0C8"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M94 158 L114 168"
              stroke="#FFE0C8"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <ellipse
              cx="38"
              cy="171"
              rx="11"
              ry="6"
              fill="#A8E6C3"
              stroke="#1B1A2E"
              strokeWidth="2"
              transform="rotate(-15 38 171)"
            />
            <ellipse
              cx="122"
              cy="171"
              rx="11"
              ry="6"
              fill="#A8E6C3"
              stroke="#1B1A2E"
              strokeWidth="2"
              transform="rotate(15 122 171)"
            />
          </>
        )}

        {hasBody && (
          <>
            <path
              d="M56 114 Q56 104 68 104 L92 104 Q104 104 104 114 L106 154 Q80 162 54 154 Z"
              fill="#FFE38A"
              stroke="#1B1A2E"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M66 138 Q80 145 94 138"
              fill="none"
              stroke="#1B1A2E"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M54 150 L106 150 L107 162 L84 164 L80 158 L76 164 L53 162 Z"
              fill="#A9CCFF"
              stroke="#1B1A2E"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </>
        )}

        <ellipse cx="80" cy="56" rx="53" ry="48" fill="#1B1A2E" />
        <ellipse cx="80" cy="66" rx="46" ry="42" fill="#FFE0C8" stroke="#1B1A2E" strokeWidth="2" />
        <path
          d="M33 68 C28 24 132 24 127 68 C121 52 112 50 104 60 C98 44 88 48 82 60 C74 44 62 46 58 60 C50 48 40 52 33 68 Z"
          fill="#1B1A2E"
          stroke="#1B1A2E"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M44 40 Q56 30 70 32"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.35"
        />

        <ellipse cx="50" cy="84" rx="7.5" ry="4.8" fill="#FFB4A2" opacity="0.85" />
        <ellipse cx="110" cy="84" rx="7.5" ry="4.8" fill="#FFB4A2" opacity="0.85" />
        <circle cx="56" cy="80" r="1.1" fill="#C98F72" />
        <circle cx="60" cy="83" r="1.1" fill="#C98F72" />
        <circle cx="64" cy="80" r="1.1" fill="#C98F72" />
        <circle cx="96" cy="80" r="1.1" fill="#C98F72" />
        <circle cx="100" cy="83" r="1.1" fill="#C98F72" />
        <circle cx="104" cy="80" r="1.1" fill="#C98F72" />
        <path
          d="M78 79 Q80 82 82 79"
          fill="none"
          stroke="#C98F72"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {eyesOpen && (
          <>
            <g className="p-blink">
              <ellipse cx="62" cy="72" rx="7" ry="8.5" fill="#2B1D1D" />
              <circle cx="64.5" cy="68.5" r="2.8" fill="#FFFFFF" />
              <circle cx="59.5" cy="76" r="1.4" fill="#FFFFFF" />
            </g>
          </>
        )}
        {eyesOpenR && (
          <>
            <g className="p-blink">
              <ellipse cx="98" cy="72" rx="7" ry="8.5" fill="#2B1D1D" />
              <circle cx="100.5" cy="68.5" r="2.8" fill="#FFFFFF" />
              <circle cx="95.5" cy="76" r="1.4" fill="#FFFFFF" />
            </g>
          </>
        )}
        {eyesArchL && (
          <>
            <path
              d="M54 76 Q62 64 70 76"
              fill="none"
              stroke="#2B1D1D"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          </>
        )}
        {eyesArchR && (
          <>
            <path
              d="M90 76 Q98 64 106 76"
              fill="none"
              stroke="#2B1D1D"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          </>
        )}
        {eyesRest && (
          <>
            <path
              d="M54 70 Q62 79 70 70"
              fill="none"
              stroke="#2B1D1D"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <path
              d="M90 70 Q98 79 106 70"
              fill="none"
              stroke="#2B1D1D"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          </>
        )}

        {mouthSmile && (
          <>
            <path
              d="M71 89 Q80 98 89 89"
              fill="none"
              stroke="#1B1A2E"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </>
        )}
        {mouthOpen && (
          <>
            <path
              d="M68 86 Q80 108 92 86 Z"
              fill="#8A3B45"
              stroke="#1B1A2E"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <ellipse cx="80" cy="97" rx="6" ry="3.6" fill="#FF8FA3" />
          </>
        )}
        {mouthCat && (
          <>
            <path
              d="M70 88 Q75 95 80 89 Q85 95 90 88"
              fill="none"
              stroke="#1B1A2E"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}

        {pWave && (
          <>
            <path
              d="M58 116 Q48 130 50 144"
              stroke="#1B1A2E"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M58 116 Q48 130 50 144"
              stroke="#FFE0C8"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="50" cy="146" r="6.5" fill="#FFE0C8" stroke="#1B1A2E" strokeWidth="2" />
            <g className="p-wave" style={{ transformOrigin: '102px 116px' }}>
              <path
                d="M102 116 Q122 110 125 88"
                stroke="#1B1A2E"
                strokeWidth="12"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M102 116 Q122 110 125 88"
                stroke="#FFE0C8"
                strokeWidth="8"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="125" cy="83" r="7.5" fill="#FFE0C8" stroke="#1B1A2E" strokeWidth="2" />
            </g>
          </>
        )}

        {pCheer && (
          <>
            <path
              d="M58 116 Q38 106 34 82"
              stroke="#1B1A2E"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M58 116 Q38 106 34 82"
              stroke="#FFE0C8"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M102 116 Q122 106 126 82"
              stroke="#1B1A2E"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M102 116 Q122 106 126 82"
              stroke="#FFE0C8"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="34" cy="77" r="7.5" fill="#FFE0C8" stroke="#1B1A2E" strokeWidth="2" />
            <circle cx="126" cy="77" r="7.5" fill="#FFE0C8" stroke="#1B1A2E" strokeWidth="2" />
            <path
              className="p-spin"
              d="M18 40 C19 46 22 49 28 50 C22 51 19 54 18 60 C17 54 14 51 8 50 C14 49 17 46 18 40Z"
              fill="#FFE38A"
              stroke="#1B1A2E"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              className="p-spin"
              d="M144 28 C145 34 148 37 154 38 C148 39 145 42 144 48 C143 42 140 39 134 38 C140 37 143 34 144 28Z"
              fill="#A9CCFF"
              stroke="#1B1A2E"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </>
        )}

        {pStudy && (
          <>
            <path
              d="M58 116 Q50 132 64 138"
              stroke="#1B1A2E"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M58 116 Q50 132 64 138"
              stroke="#FFE0C8"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <rect
              x="62"
              y="122"
              width="40"
              height="30"
              rx="3"
              fill="#FFFFFF"
              stroke="#1B1A2E"
              strokeWidth="2"
            />
            <rect
              x="62"
              y="122"
              width="7"
              height="30"
              rx="2"
              fill="#CDB8FF"
              stroke="#1B1A2E"
              strokeWidth="2"
            />
            <path
              d="M74 132 H96 M74 139 H92 M74 146 H88"
              stroke="#1B1A2E"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.5"
            />
            <circle cx="64" cy="138" r="6.5" fill="#FFE0C8" stroke="#1B1A2E" strokeWidth="2" />
            <path
              d="M102 116 Q120 112 122 98"
              stroke="#1B1A2E"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M102 116 Q120 112 122 98"
              stroke="#FFE0C8"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <g transform="rotate(30 122 94)">
              <rect
                x="117.5"
                y="52"
                width="9"
                height="46"
                rx="2"
                fill="#FFE38A"
                stroke="#1B1A2E"
                strokeWidth="2"
              />
              <path
                d="M117.5 52 L122 40 L126.5 52 Z"
                fill="#FFE0C8"
                stroke="#1B1A2E"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path d="M120.4 45.5 L122 40 L123.6 45.5 Z" fill="#1B1A2E" />
              <rect
                x="117.5"
                y="94"
                width="9"
                height="7"
                rx="2"
                fill="#FFC2E0"
                stroke="#1B1A2E"
                strokeWidth="2"
              />
            </g>
            <circle cx="122" cy="96" r="7" fill="#FFE0C8" stroke="#1B1A2E" strokeWidth="2" />
            <path
              className="p-spin"
              d="M142 54 C143 58 145 60 149 61 C145 62 143 64 142 68 C141 64 139 62 135 61 C139 60 141 58 142 54Z"
              fill="#FFE38A"
              stroke="#1B1A2E"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </>
        )}

        {pMug && (
          <>
            <path
              d="M58 116 Q50 136 68 140"
              stroke="#1B1A2E"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M58 116 Q50 136 68 140"
              stroke="#FFE0C8"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M102 116 Q110 136 92 140"
              stroke="#1B1A2E"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M102 116 Q110 136 92 140"
              stroke="#FFE0C8"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M95 130 Q106 130 105 138 Q104 144 95 143"
              fill="none"
              stroke="#1B1A2E"
              strokeWidth="2.4"
            />
            <rect
              x="66"
              y="124"
              width="30"
              height="26"
              rx="6"
              fill="#FFFFFF"
              stroke="#1B1A2E"
              strokeWidth="2"
            />
            <rect
              x="66"
              y="124"
              width="30"
              height="8"
              rx="4"
              fill="#A8E6C3"
              stroke="#1B1A2E"
              strokeWidth="2"
            />
            <path
              d="M81 141 C75 137 76 133 79 134 C80 134 81 135 81 136 C81 135 82 134 83 134 C86 133 87 137 81 141Z"
              fill="#FFB4A2"
              stroke="#1B1A2E"
              strokeWidth="1.2"
            />
            <circle cx="66" cy="140" r="6.5" fill="#FFE0C8" stroke="#1B1A2E" strokeWidth="2" />
            <circle cx="96" cy="140" r="6.5" fill="#FFE0C8" stroke="#1B1A2E" strokeWidth="2" />
            <path
              className="p-steam"
              d="M73 120 Q70 114 74 110"
              fill="none"
              stroke="#1B1A2E"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.5"
            />
            <path
              className="p-steam"
              style={{ animationDelay: '-.7s' }}
              d="M81 120 Q78 114 82 110"
              fill="none"
              stroke="#1B1A2E"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.5"
            />
            <path
              className="p-steam"
              style={{ animationDelay: '-1.3s' }}
              d="M89 120 Q86 114 90 110"
              fill="none"
              stroke="#1B1A2E"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.5"
            />
          </>
        )}

        {pHug && (
          <>
            <rect
              x="52"
              y="120"
              width="56"
              height="42"
              rx="18"
              fill="#FFC2E0"
              stroke="#1B1A2E"
              strokeWidth="2"
            />
            <path
              d="M80 130 L83 138 L91 138 L85 143 L87 151 L80 146 L73 151 L75 143 L69 138 L77 138 Z"
              fill="#FFE38A"
              stroke="#1B1A2E"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M58 116 Q44 138 62 150"
              stroke="#1B1A2E"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M58 116 Q44 138 62 150"
              stroke="#FFE0C8"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M102 116 Q116 138 98 150"
              stroke="#1B1A2E"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M102 116 Q116 138 98 150"
              stroke="#FFE0C8"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="62" cy="150" r="6.5" fill="#FFE0C8" stroke="#1B1A2E" strokeWidth="2" />
            <circle cx="98" cy="150" r="6.5" fill="#FFE0C8" stroke="#1B1A2E" strokeWidth="2" />
            <text
              className="p-zzz"
              x="126"
              y="44"
              fontFamily="Gabarito,sans-serif"
              fontWeight="800"
              fontSize="20"
              fill="#1B1A2E"
            >
              z
            </text>
            <text
              className="p-zzz"
              style={{ animationDelay: '-1.3s' }}
              x="140"
              y="24"
              fontFamily="Gabarito,sans-serif"
              fontWeight="800"
              fontSize="13"
              fill="#1B1A2E"
            >
              z
            </text>
          </>
        )}

        {pGear && (
          <>
            <path
              d="M58 116 Q48 130 50 144"
              stroke="#1B1A2E"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M58 116 Q48 130 50 144"
              stroke="#FFE0C8"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="50" cy="146" r="6.5" fill="#FFE0C8" stroke="#1B1A2E" strokeWidth="2" />
            <path
              d="M102 116 Q122 112 124 96"
              stroke="#1B1A2E"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M102 116 Q122 112 124 96"
              stroke="#FFE0C8"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <g transform="translate(130 74)">
              <g className="p-spin">
                <path
                  d="M-4 -16 L4 -16 L5.5 -11 L10 -13.5 L15 -8.5 L12.5 -4 L17 -4 L17 4 L12.5 4 L15 8.5 L10 13.5 L5.5 11 L4 16 L-4 16 L-5.5 11 L-10 13.5 L-15 8.5 L-12.5 4 L-17 4 L-17 -4 L-12.5 -4 L-15 -8.5 L-10 -13.5 L-5.5 -11 Z"
                  fill="#A9CCFF"
                  stroke="#1B1A2E"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <circle r="5.5" fill="#FFFFFF" stroke="#1B1A2E" strokeWidth="2" />
              </g>
            </g>
            <circle cx="124" cy="94" r="7" fill="#FFE0C8" stroke="#1B1A2E" strokeWidth="2" />
          </>
        )}

        {pPeek && (
          <>
            <circle cx="38" cy="116" r="9" fill="#FFE0C8" stroke="#1B1A2E" strokeWidth="2" />
            <g className="p-wave" style={{ transformOrigin: '122px 122px' }}>
              <path
                d="M122 124 L122 108"
                stroke="#1B1A2E"
                strokeWidth="12"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M122 124 L122 108"
                stroke="#FFE0C8"
                strokeWidth="8"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="122" cy="104" r="9" fill="#FFE0C8" stroke="#1B1A2E" strokeWidth="2" />
            </g>
          </>
        )}
      </g>
    </svg>
  )
}
