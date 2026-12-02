import type { HeroScene, HeroSceneId } from '../../data/heroScenes'

interface HeroSceneVisualProps {
  scene: HeroScene
}

const SCENE_GRADIENTS: Record<HeroSceneId, string> = {
  physics:
    'radial-gradient(ellipse 68% 74% at 74% 48%, color-mix(in srgb, #466460 60%, transparent), transparent 72%), radial-gradient(ellipse 52% 48% at 24% 32%, color-mix(in srgb, #173532 72%, transparent), transparent 70%), linear-gradient(115deg, color-mix(in srgb, #101414 42%, #173532) 0%, #173532 48%, color-mix(in srgb, #173532 52%, #466460) 100%)',
  engineering:
    'radial-gradient(ellipse 66% 72% at 74% 48%, color-mix(in srgb, #466460 66%, transparent), transparent 72%), radial-gradient(ellipse 50% 48% at 22% 36%, color-mix(in srgb, #173532 68%, transparent), transparent 70%), linear-gradient(122deg, color-mix(in srgb, #101414 38%, #173532) 0%, #173532 52%, color-mix(in srgb, #173532 48%, #466460) 100%)',
  computation:
    'radial-gradient(ellipse 70% 72% at 74% 46%, color-mix(in srgb, #80d5cb 15%, transparent), transparent 68%), radial-gradient(ellipse 60% 60% at 70% 50%, color-mix(in srgb, #466460 56%, transparent), transparent 72%), linear-gradient(112deg, color-mix(in srgb, #101414 44%, #173532) 0%, #173532 46%, color-mix(in srgb, #173532 54%, #466460) 100%)',
  exploration:
    'radial-gradient(ellipse 66% 70% at 76% 44%, color-mix(in srgb, #ffb598 11%, transparent), transparent 66%), radial-gradient(ellipse 62% 64% at 70% 52%, color-mix(in srgb, #466460 58%, transparent), transparent 72%), linear-gradient(120deg, color-mix(in srgb, #101414 40%, #173532) 0%, #173532 50%, color-mix(in srgb, #173532 52%, #466460) 100%)',
}

interface EllipseSpec {
  rx: number
  ry: number
  rotate: number
  opacity: number
}

const PHYSICS_ELLIPSES: readonly EllipseSpec[] = [
  { rx: 228, ry: 162, rotate: -70, opacity: 0.24 },
  { rx: 218, ry: 138, rotate: -48, opacity: 0.34 },
  { rx: 232, ry: 176, rotate: -26, opacity: 0.22 },
  { rx: 204, ry: 186, rotate: -10, opacity: 0.38 },
  { rx: 222, ry: 132, rotate: 10, opacity: 0.26 },
  { rx: 196, ry: 164, rotate: 28, opacity: 0.42 },
  { rx: 228, ry: 146, rotate: 48, opacity: 0.26 },
  { rx: 210, ry: 178, rotate: 66, opacity: 0.34 },
  { rx: 234, ry: 152, rotate: 84, opacity: 0.22 },
]

/**
 * Full-bleed dark Concept C atmospheric backdrop, dot-matrix texture,
 * and right-weighted geometric scientific artwork matching Reference P2.
 */
export function HeroSceneVisual({ scene }: HeroSceneVisualProps) {
  return (
    <div
      role="img"
      aria-label={scene.alt}
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      style={{ background: SCENE_GRADIENTS[scene.id] }}
    >
      {/* Evenly distributed scientific dot-matrix texture across Header + Hero */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle, color-mix(in srgb, var(--hero-accent) 18%, transparent) 0.9px, transparent 0.9px)',
          backgroundSize: '16px 16px',
        }}
      />

      {scene.imageSrc ? (
        <div className="absolute inset-0">
          <img
            src={scene.imageSrc}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, color-mix(in srgb, #101414 78%, #173532) 0%, color-mix(in srgb, #173532 62%, transparent) 50%, transparent 100%)',
            }}
          />
        </div>
      ) : (
        <div className="absolute inset-y-0 right-[-18%] flex w-[116%] items-center justify-end opacity-30 sm:right-[-4%] sm:w-[clamp(24rem,56vw,38rem)] sm:opacity-65 lg:right-[clamp(0rem,3.5vw,5.5rem)] lg:w-[clamp(29rem,46vw,56rem)] lg:opacity-100">
          <svg
            viewBox="0 0 720 640"
            preserveAspectRatio="xMidYMid meet"
            className="h-full max-h-[min(82svh,52rem)] w-full"
            aria-hidden="true"
            focusable="false"
          >
            {scene.id === 'physics' && (
              <g>
                {/* Dotted outer spherical boundary */}
                <circle
                  cx="364"
                  cy="268"
                  r="238"
                  fill="none"
                  stroke="var(--hero-accent)"
                  strokeOpacity="0.28"
                  strokeWidth="1.2"
                  strokeDasharray="2 7"
                />

                {/* Overlapping thin elliptical curves forming a spherical geometric structure */}
                {PHYSICS_ELLIPSES.map((ellipse) => (
                  <ellipse
                    key={`${ellipse.rotate}-${ellipse.rx}`}
                    cx="364"
                    cy="268"
                    rx={ellipse.rx}
                    ry={ellipse.ry}
                    transform={`rotate(${ellipse.rotate} 364 268)`}
                    fill="none"
                    stroke="var(--hero-accent)"
                    strokeOpacity={ellipse.opacity}
                    strokeWidth="1.1"
                  />
                ))}

                {/* Muted terracotta wave sweeping beneath the main structure */}
                <path
                  d="M 18 478 C 96 410, 174 422, 260 506 C 344 588, 418 588, 504 500 C 574 426, 636 420, 702 474"
                  fill="none"
                  stroke="var(--hero-trajectory)"
                  strokeOpacity="0.62"
                  strokeWidth="1.35"
                />
              </g>
            )}

            {scene.id === 'engineering' && (
              <g>
                <circle
                  cx="364"
                  cy="294"
                  r="238"
                  fill="none"
                  stroke="var(--hero-accent)"
                  strokeOpacity="0.28"
                  strokeWidth="1.2"
                  strokeDasharray="2 7"
                />
                <circle
                  cx="364"
                  cy="294"
                  r="176"
                  fill="none"
                  stroke="var(--hero-accent)"
                  strokeOpacity="0.34"
                  strokeWidth="1.1"
                />
                <circle
                  cx="364"
                  cy="294"
                  r="112"
                  fill="none"
                  stroke="var(--hero-accent)"
                  strokeOpacity="0.26"
                  strokeWidth="1.1"
                  strokeDasharray="5 6"
                />
                <ellipse
                  cx="364"
                  cy="294"
                  rx="224"
                  ry="98"
                  transform="rotate(-28 364 294)"
                  fill="none"
                  stroke="var(--hero-accent)"
                  strokeOpacity="0.4"
                  strokeWidth="1.15"
                />
                <ellipse
                  cx="364"
                  cy="294"
                  rx="224"
                  ry="98"
                  transform="rotate(28 364 294)"
                  fill="none"
                  stroke="var(--hero-accent)"
                  strokeOpacity="0.32"
                  strokeWidth="1.1"
                />
                {/* Kinematic linkage lines & joint nodes */}
                <line
                  x1="210"
                  y1="432"
                  x2="342"
                  y2="276"
                  stroke="var(--hero-accent)"
                  strokeOpacity="0.58"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <line
                  x1="342"
                  y1="276"
                  x2="518"
                  y2="232"
                  stroke="var(--hero-accent)"
                  strokeOpacity="0.72"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle
                  cx="210"
                  cy="432"
                  r="7"
                  fill="#173532"
                  stroke="var(--hero-accent)"
                  strokeWidth="1.75"
                />
                <circle
                  cx="342"
                  cy="276"
                  r="6"
                  fill="#173532"
                  stroke="var(--hero-accent)"
                  strokeWidth="1.75"
                />
                <circle cx="518" cy="232" r="5" fill="var(--hero-trajectory)" />
                {/* Muted terracotta trajectory arc beneath */}
                <path
                  d="M 46 476 C 146 392, 224 412, 304 494 C 384 574, 466 544, 560 442 C 614 384, 654 384, 692 418"
                  fill="none"
                  stroke="var(--hero-trajectory)"
                  strokeOpacity="0.62"
                  strokeWidth="1.35"
                />
              </g>
            )}

            {scene.id === 'computation' && (
              <g>
                <circle
                  cx="364"
                  cy="294"
                  r="238"
                  fill="none"
                  stroke="var(--hero-accent)"
                  strokeOpacity="0.28"
                  strokeWidth="1.2"
                  strokeDasharray="2 7"
                />
                {[150, 195, 240, 294, 348, 393, 438].map((y, idx) => {
                  const offset = (idx - 3) * 26
                  return (
                    <path
                      key={y}
                      d={`M 68 ${y} C 196 ${y}, 256 ${294 + offset * 1.45}, 364 ${294 + offset * 1.45} C 472 ${294 + offset * 1.45}, 532 ${y}, 660 ${y}`}
                      fill="none"
                      stroke="var(--hero-accent)"
                      strokeOpacity={idx === 3 ? 0.48 : 0.3}
                      strokeWidth="1.15"
                    />
                  )
                })}
                <ellipse
                  cx="364"
                  cy="294"
                  rx="132"
                  ry="46"
                  fill="none"
                  stroke="var(--hero-accent)"
                  strokeOpacity="0.55"
                  strokeWidth="1.35"
                />
                <path
                  d="M 28 456 C 118 378, 194 390, 272 478 C 350 564, 428 558, 514 456 C 578 380, 636 378, 692 436"
                  fill="none"
                  stroke="var(--hero-trajectory)"
                  strokeOpacity="0.62"
                  strokeWidth="1.35"
                />
              </g>
            )}

            {scene.id === 'exploration' && (
              <g>
                <circle
                  cx="364"
                  cy="294"
                  r="238"
                  fill="none"
                  stroke="var(--hero-accent)"
                  strokeOpacity="0.26"
                  strokeWidth="1.2"
                  strokeDasharray="2 7"
                />
                {[0, 1, 2, 3, 4, 5].map((layer) => {
                  const yBase = 212 + layer * 42
                  return (
                    <path
                      key={layer}
                      d={`M 74 ${yBase + 68} C 166 ${yBase - 24}, 244 ${yBase + 46}, 352 ${yBase - 42} C 446 ${yBase - 112}, 526 ${yBase + 16}, 652 ${yBase - 18}`}
                      fill="none"
                      stroke="var(--hero-accent)"
                      strokeOpacity={0.22 + layer * 0.04}
                      strokeWidth="1.15"
                    />
                  )
                })}
                <path
                  d="M 38 470 C 134 388, 212 406, 292 490 C 370 570, 444 548, 536 446 C 594 382, 646 382, 694 432"
                  fill="none"
                  stroke="var(--hero-trajectory)"
                  strokeOpacity="0.62"
                  strokeWidth="1.35"
                />
              </g>
            )}
          </svg>
        </div>
      )}
    </div>
  )
}
