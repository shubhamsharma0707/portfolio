import { useId } from 'react';

const BG = '#101013';
const SURFACE = '#1a1a1e';
const SURFACE_2 = '#26262b';
const LINE = 'rgba(255,255,255,0.14)';
const LINE_SOFT = 'rgba(255,255,255,0.07)';
const TEXT = '#f3f3f5';
const MUTED = '#a3a2a9';
const YELLOW = '#d9d8dc';
const YELLOW_SOFT = 'rgba(207,238,224,0.2)';

export function ProjectArt({ id }: { id: string }) {
  const uid = 'art' + useId().replace(/[^a-zA-Z0-9_-]/g, '');

  return (
    <svg className="project-art" viewBox="0 0 480 320" aria-hidden="true">
      <defs>
        <radialGradient id={uid + '-glow'} cx=".5" cy=".48" r=".62">
          <stop stopColor={YELLOW} stopOpacity=".14" />
          <stop offset="1" stopColor={BG} stopOpacity="0" />
        </radialGradient>
        <pattern id={uid + '-grid'} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke={LINE_SOFT} strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="480" height="320" fill={BG} />
      <rect width="480" height="320" fill={`url(#${uid}-grid)`} />
      <rect width="480" height="320" fill={`url(#${uid}-glow)`} />

      {/* Subtle orbital ring backdrop */}
      <ellipse
        cx="240"
        cy="160"
        rx="178"
        ry="62"
        transform="rotate(-14 240 160)"
        fill="none"
        stroke={LINE}
        strokeDasharray="3 6"
      />

      {id === 'rishi' && (
        <g>
          {/* Multi-agent orchestration nodes */}
          <line x1="240" y1="108" x2="142" y2="210" stroke={LINE} strokeWidth="1.5" />
          <line x1="240" y1="108" x2="240" y2="218" stroke={YELLOW} strokeOpacity="0.65" strokeWidth="1.5" />
          <line x1="240" y1="108" x2="338" y2="210" stroke={LINE} strokeWidth="1.5" />
          <rect x="190" y="76" width="100" height="44" rx="8" fill={SURFACE_2} stroke={YELLOW} strokeWidth="1.4" />
          <circle cx="208" cy="98" r="4" fill={YELLOW} />
          <rect x="220" y="94" width="54" height="8" rx="4" fill={TEXT} opacity="0.88" />
          {[
            { x: 92, y: 196, w: 48, accent: false },
            { x: 190, y: 204, w: 54, accent: true },
            { x: 288, y: 196, w: 44, accent: false },
          ].map((node, i) => (
            <g key={i}>
              <rect
                x={node.x}
                y={node.y}
                width="100"
                height="48"
                rx="8"
                fill={SURFACE}
                stroke={node.accent ? YELLOW : LINE}
                strokeWidth="1.2"
              />
              <circle cx={node.x + 17} cy={node.y + 18} r="3.5" fill={node.accent ? YELLOW : MUTED} />
              <rect x={node.x + 28} y={node.y + 14} width={node.w} height="7" rx="3.5" fill={TEXT} opacity="0.8" />
              <rect x={node.x + 14} y={node.y + 30} width="70" height="5" rx="2.5" fill={MUTED} opacity="0.4" />
            </g>
          ))}
        </g>
      )}

      {id === 'vaya' && (
        <g>
          {/* Local agent permission dialog + TCP ring */}
          <circle cx="240" cy="160" r="96" fill="none" stroke={YELLOW_SOFT} strokeWidth="1.2" />
          <circle cx="240" cy="160" r="74" fill="none" stroke={LINE} strokeWidth="1" />
          <rect x="128" y="96" width="224" height="128" rx="12" fill={SURFACE} stroke={LINE} strokeWidth="1.3" />
          <circle cx="148" cy="116" r="4" fill={MUTED} opacity="0.5" />
          <circle cx="162" cy="116" r="4" fill={MUTED} opacity="0.5" />
          <circle cx="176" cy="116" r="4" fill={YELLOW} opacity="0.85" />
          <line x1="128" y1="132" x2="352" y2="132" stroke={LINE_SOFT} />
          <rect x="150" y="148" width="126" height="8" rx="4" fill={TEXT} opacity="0.85" />
          <rect x="150" y="164" width="168" height="6" rx="3" fill={MUTED} opacity="0.45" />
          <rect x="150" y="186" width="68" height="22" rx="5" fill={YELLOW} />
          <rect x="228" y="186" width="68" height="22" rx="5" fill={SURFACE_2} stroke={LINE} />
        </g>
      )}

      {id === 'docsentry' && (
        <g>
          {/* Stacked document comparison / drift lines */}
          <rect x="130" y="76" width="144" height="176" rx="10" fill={SURFACE} stroke={LINE} strokeWidth="1.2" />
          <rect x="152" y="100" width="64" height="7" rx="3.5" fill={TEXT} opacity="0.7" />
          {[122, 140, 158, 176, 194, 212].map((y, i) => (
            <rect
              key={i}
              x="152"
              y={y}
              width={i % 2 === 0 ? 96 : 76}
              height="6"
              rx="3"
              fill={i === 2 ? YELLOW : MUTED}
              opacity={i === 2 ? 0.85 : 0.35}
            />
          ))}
          <rect x="206" y="96" width="144" height="156" rx="10" fill={SURFACE_2} stroke={YELLOW} strokeOpacity="0.6" strokeWidth="1.2" />
          <rect x="228" y="118" width="70" height="7" rx="3.5" fill={TEXT} opacity="0.9" />
          {[142, 160, 178, 196, 214].map((y, i) => (
            <rect
              key={i}
              x="228"
              y={y}
              width={i === 1 ? 82 : i === 3 ? 64 : 98}
              height="6"
              rx="3"
              fill={i === 1 || i === 3 ? YELLOW : MUTED}
              opacity={i === 1 || i === 3 ? 0.9 : 0.4}
            />
          ))}
        </g>
      )}

      {id === 'office-hours' && (
        <g>
          {/* Open notebook / learning session schematic */}
          <rect x="112" y="88" width="124" height="148" rx="8" fill={SURFACE} stroke={LINE} strokeWidth="1.2" />
          <rect x="244" y="88" width="124" height="148" rx="8" fill={SURFACE_2} stroke={YELLOW} strokeOpacity="0.55" strokeWidth="1.2" />
          <circle cx="174" cy="134" r="18" fill={YELLOW_SOFT} stroke={YELLOW} strokeWidth="1.3" />
          <circle cx="174" cy="134" r="6" fill={YELLOW} />
          <rect x="134" y="168" width="80" height="6" rx="3" fill={TEXT} opacity="0.7" />
          <rect x="144" y="182" width="60" height="5" rx="2.5" fill={MUTED} opacity="0.45" />
          <rect x="266" y="114" width="78" height="7" rx="3.5" fill={TEXT} opacity="0.88" />
          {[138, 156, 174, 192].map((y, i) => (
            <rect key={i} x="266" y={y} width={i === 3 ? 52 : 82} height="6" rx="3" fill={i === 0 ? YELLOW : MUTED} opacity={i === 0 ? 0.8 : 0.4} />
          ))}
        </g>
      )}

      {id === 'delulu' && (
        <g>
          {/* Real-time chat bubbles */}
          <rect x="108" y="86" width="178" height="64" rx="12" fill={SURFACE_2} stroke={LINE} strokeWidth="1.2" />
          <rect x="130" y="106" width="118" height="7" rx="3.5" fill={TEXT} opacity="0.82" />
          <rect x="130" y="122" width="84" height="6" rx="3" fill={MUTED} opacity="0.45" />
          <rect x="194" y="168" width="178" height="64" rx="12" fill={SURFACE} stroke={YELLOW} strokeOpacity="0.7" strokeWidth="1.2" />
          <rect x="216" y="188" width="124" height="7" rx="3.5" fill={YELLOW} opacity="0.92" />
          <rect x="216" y="204" width="90" height="6" rx="3" fill={TEXT} opacity="0.55" />
          <circle cx="348" cy="182" r="4" fill={YELLOW} />
        </g>
      )}

      {id === 'dineo' && (
        <g>
          {/* Campus canteen order ticket */}
          <rect x="128" y="96" width="224" height="128" rx="12" fill={SURFACE} stroke={LINE} strokeWidth="1.3" />
          <line x1="278" y1="96" x2="278" y2="224" stroke={YELLOW} strokeOpacity="0.45" strokeDasharray="5 5" strokeWidth="1.2" />
          <rect x="152" y="122" width="96" height="8" rx="4" fill={TEXT} opacity="0.9" />
          <rect x="152" y="144" width="80" height="6" rx="3" fill={MUTED} opacity="0.45" />
          <rect x="152" y="160" width="92" height="6" rx="3" fill={MUTED} opacity="0.45" />
          <rect x="152" y="186" width="54" height="16" rx="4" fill={YELLOW_SOFT} stroke={YELLOW} strokeWidth="1" />
          <rect x="296" y="126" width="38" height="38" rx="8" fill={YELLOW} />
          <rect x="296" y="180" width="38" height="7" rx="3.5" fill={MUTED} opacity="0.5" />
        </g>
      )}

      {id === 'direct-dine' && (
        <g>
          {/* Layered browser wireframe previews */}
          <rect x="108" y="84" width="204" height="132" rx="10" fill={SURFACE} stroke={LINE} strokeWidth="1.1" />
          <rect x="168" y="106" width="204" height="132" rx="10" fill={SURFACE_2} stroke={YELLOW} strokeOpacity="0.65" strokeWidth="1.3" />
          <line x1="168" y1="130" x2="372" y2="130" stroke={LINE} />
          <circle cx="186" cy="118" r="3.5" fill={YELLOW} />
          <circle cx="198" cy="118" r="3.5" fill={MUTED} opacity="0.5" />
          <circle cx="210" cy="118" r="3.5" fill={MUTED} opacity="0.5" />
          <rect x="188" y="148" width="112" height="10" rx="5" fill={TEXT} opacity="0.9" />
          <rect x="188" y="168" width="164" height="48" rx="6" fill={SURFACE} stroke={LINE} />
          <rect x="200" y="182" width="56" height="20" rx="4" fill={YELLOW} opacity="0.9" />
        </g>
      )}
    </svg>
  );
}
