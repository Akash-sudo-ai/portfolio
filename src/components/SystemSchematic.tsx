import type { SchematicKind } from '../data/portfolioData';

interface SystemSchematicProps {
  kind: SchematicKind;
}

/**
 * Crisp retro pixel-grid SVG technical diagrams rendered inside the
 * Development Arcade inspection panel. Pure visual schematics (no fake stats).
 */
export function SystemSchematic({ kind }: SystemSchematicProps) {
  return (
    <svg
      viewBox="0 0 320 140"
      className="h-full w-full bg-[#0d0a0f]"
      role="img"
      aria-label={`Diagram illustrating ${kind} system architecture`}
    >
      {/* Background pixel grid */}
      <defs>
        <pattern
          id={`grid-${kind}`}
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 16 0 L 0 0 0 16"
            fill="none"
            stroke="#1e1721"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="320" height="140" fill={`url(#grid-${kind})`} />

      {kind === 'timeloop' && (
        <g strokeWidth="2">
          <circle cx="100" cy="70" r="44" fill="#161118" stroke="#46323d" />
          <circle cx="100" cy="70" r="36" fill="none" stroke="#9e1b29" strokeDasharray="6 4" />
          <line x1="100" y1="70" x2="100" y2="42" stroke="#ede6e3" />
          <line x1="100" y1="70" x2="124" y2="62" stroke="#cf2a3c" />
          <rect x="96" y="66" width="8" height="8" fill="#ede6e3" />
          <path d="M 168 48 L 280 48 L 280 92 L 168 92 Z" fill="#151017" stroke="#46323d" />
          <path d="M 184 70 L 210 70 M 224 70 L 264 70" stroke="#cf2a3c" strokeDasharray="4 3" />
          <rect x="178" y="62" width="12" height="16" fill="#9e1b29" />
          <rect x="210" y="62" width="14" height="16" fill="#2c212c" stroke="#ede6e3" />
          <rect x="256" y="62" width="14" height="16" fill="#2c212c" stroke="#cf2a3c" />
          <path d="M 263 52 Q 263 28 190 28 Q 132 28 128 40" fill="none" stroke="#a69a9d" strokeDasharray="4 4" />
        </g>
      )}

      {kind === 'roomswap' && (
        <g strokeWidth="2">
          <rect x="34" y="24" width="66" height="40" fill="#1b141e" stroke="#cf2a3c" />
          <rect x="128" y="24" width="66" height="40" fill="#151017" stroke="#46323d" />
          <rect x="222" y="24" width="66" height="40" fill="#1b141e" stroke="#9e1b29" />
          <rect x="81" y="80" width="66" height="40" fill="#151017" stroke="#46323d" />
          <rect x="175" y="80" width="66" height="40" fill="#151017" stroke="#ede6e3" />
          <path d="M 100 44 L 128 44 M 194 44 L 222 44 M 67 64 L 114 80 M 255 64 L 208 80" stroke="#cf2a3c" strokeDasharray="4 3" />
          <path d="M 100 44 L 222 96" stroke="#85767b" strokeWidth="1.5" strokeDasharray="3 4" />
        </g>
      )}

      {kind === 'puzzle' && (
        <g strokeWidth="2">
          <rect x="28" y="46" width="52" height="48" fill="#1a131d" stroke="#ede6e3" />
          <rect x="38" y="58" width="12" height="12" fill="#9e1b29" />
          <rect x="56" y="58" width="14" height="24" fill="#2c212c" stroke="#a69a9d" />
          <rect x="134" y="30" width="52" height="32" fill="#1a131d" stroke="#cf2a3c" />
          <rect x="134" y="78" width="52" height="32" fill="#1a131d" stroke="#46323d" />
          <rect x="240" y="46" width="52" height="48" fill="#1a131d" stroke="#9e1b29" />
          <circle cx="266" cy="70" r="10" fill="#2a161c" stroke="#cf2a3c" />
          <path d="M 80 62 L 108 62 L 108 46 L 134 46" fill="none" stroke="#cf2a3c" />
          <path d="M 80 78 L 108 78 L 108 94 L 134 94" fill="none" stroke="#a69a9d" />
          <path d="M 186 46 L 214 46 L 214 62 L 240 62" fill="none" stroke="#cf2a3c" />
          <path d="M 186 94 L 214 94 L 214 78 L 240 78" fill="none" stroke="#ede6e3" strokeDasharray="4 3" />
        </g>
      )}

      {kind === 'inventory' && (
        <g strokeWidth="2">
          {[0, 1, 2, 3].map((col) =>
            [0, 1].map((row) => (
              <rect
                key={`${col}-${row}`}
                x={38 + col * 38}
                y={32 + row * 38}
                width="30"
                height="30"
                fill={col === 0 && row === 0 ? '#2b1318' : '#161118'}
                stroke={col === 0 && row === 0 ? '#cf2a3c' : '#46323d'}
              />
            ))
          )}
          <rect x="46" y="40" width="14" height="6" fill="#ede6e3" />
          <rect x="52" y="46" width="4" height="10" fill="#ede6e3" />
          <rect x="86" y="42" width="10" height="12" fill="#9e1b29" />
          <rect x="206" y="32" width="84" height="68" fill="#161118" stroke="#46323d" />
          <line x1="220" y1="50" x2="276" y2="50" stroke="#cf2a3c" />
          <line x1="220" y1="66" x2="268" y2="66" stroke="#a69a9d" />
          <line x1="220" y1="82" x2="256" y2="82" stroke="#a69a9d" />
        </g>
      )}

      {kind === 'lighting' && (
        <g>
          <rect x="148" y="16" width="24" height="10" fill="#cf2a3c" />
          <polygon points="150,26 170,26 270,126 50,126" fill="#9e1b29" opacity="0.22" />
          <polygon points="154,26 166,26 226,126 94,126" fill="#cf2a3c" opacity="0.2" />
          <rect x="130" y="92" width="22" height="34" fill="#09070a" stroke="#46323d" strokeWidth="2" />
          <rect x="172" y="76" width="18" height="50" fill="#09070a" stroke="#9e1b29" strokeWidth="2" />
          <line x1="28" y1="126" x2="292" y2="126" stroke="#46323d" strokeWidth="2" />
        </g>
      )}

      {kind === 'movement' && (
        <g strokeWidth="2" fill="none">
          <rect x="24" y="102" width="68" height="16" fill="#1b141e" stroke="#46323d" />
          <rect x="216" y="80" width="20" height="44" fill="#1b141e" stroke="#46323d" />
          <rect x="256" y="52" width="40" height="16" fill="#1b141e" stroke="#ede6e3" />
          <path d="M 60 100 Q 98 30 142 56" stroke="#ede6e3" />
          <path d="M 142 56 Q 178 24 216 86" stroke="#cf2a3c" strokeDasharray="5 3" />
          <line x1="176" y1="16" x2="142" y2="56" stroke="#a69a9d" />
          <circle cx="176" cy="16" r="4" fill="#cf2a3c" stroke="none" />
          <rect x="52" y="86" width="12" height="16" fill="#ede6e3" stroke="none" />
          <rect x="136" y="48" width="12" height="16" fill="#9e1b29" stroke="none" />
          <path d="M 216 88 L 256 60" stroke="#cf2a3c" />
        </g>
      )}

      {kind === 'combat' && (
        <g strokeWidth="2">
          <rect x="58" y="64" width="18" height="32" fill="#ede6e3" />
          <path d="M 88 38 Q 168 62 118 106" fill="none" stroke="#9e1b29" strokeWidth="6" />
          <path d="M 102 30 Q 192 60 132 108" fill="none" stroke="#cf2a3c" strokeWidth="3" />
          <rect x="206" y="56" width="26" height="40" fill="#231924" stroke="#cf2a3c" />
          <path d="M 178 76 L 200 76 M 192 68 L 200 76 L 192 84" stroke="#ede6e3" fill="none" />
          <path d="M 240 76 L 272 76 M 264 68 L 272 76 L 264 84" stroke="#cf2a3c" fill="none" strokeDasharray="3 3" />
          <line x1="28" y1="98" x2="292" y2="98" stroke="#46323d" />
        </g>
      )}

      {kind === 'enemy' && (
        <g strokeWidth="2">
          <rect x="44" y="86" width="28" height="22" fill="#231924" stroke="#cf2a3c" />
          <path d="M 32 108 L 138 108" stroke="#46323d" />
          <path d="M 78 96 L 122 96" stroke="#ede6e3" strokeDasharray="4 3" />
          <polygon points="214,34 242,48 214,62 186,48" fill="#2b1318" stroke="#cf2a3c" />
          <path d="M 186 48 Q 158 70 136 88" fill="none" stroke="#cf2a3c" strokeDasharray="4 3" />
          <path d="M 242 48 Q 268 38 282 58" fill="none" stroke="#a69a9d" />
          <circle cx="136" cy="88" r="7" fill="none" stroke="#ede6e3" />
        </g>
      )}

      {kind === 'projectile' && (
        <g strokeWidth="2">
          <rect x="34" y="54" width="24" height="32" fill="#231924" stroke="#ede6e3" />
          <line x1="58" y1="70" x2="274" y2="30" stroke="#9e1b29" strokeDasharray="5 4" />
          <line x1="58" y1="70" x2="282" y2="70" stroke="#cf2a3c" />
          <line x1="58" y1="70" x2="274" y2="110" stroke="#9e1b29" strokeDasharray="5 4" />
          <rect x="132" y="52" width="10" height="6" fill="#ede6e3" />
          <rect x="184" y="67" width="14" height="6" fill="#cf2a3c" />
          <rect x="132" y="82" width="10" height="6" fill="#ede6e3" />
          <rect x="234" y="34" width="10" height="6" fill="#cf2a3c" />
          <rect x="234" y="100" width="10" height="6" fill="#cf2a3c" />
        </g>
      )}

      {kind === 'status' && (
        <g strokeWidth="2">
          {[
            { x: 40, color: '#64a85d', label: 'P' },
            { x: 108, color: '#d4512e', label: 'F' },
            { x: 176, color: '#d6b446', label: 'E' },
            { x: 244, color: '#9e1b29', label: 'S' },
          ].map((node) => (
            <g key={node.label}>
              <rect x={node.x} y="44" width="40" height="40" fill="#18121b" stroke={node.color} />
              <rect x={node.x + 12} y="56" width="16" height="16" fill={node.color} opacity="0.85" />
              <line x1={node.x + 20} y1="84" x2={node.x + 20} y2="108" stroke={node.color} />
            </g>
          ))}
          <line x1="60" y1="108" x2="264" y2="108" stroke="#ede6e3" />
        </g>
      )}

      {kind === 'leveldesign' && (
        <g strokeWidth="2">
          <rect x="28" y="32" width="84" height="44" fill="#1c151f" stroke="#cf2a3c" />
          <rect x="112" y="18" width="96" height="58" fill="#161118" stroke="#46323d" />
          <rect x="208" y="32" width="84" height="44" fill="#1c151f" stroke="#9e1b29" />
          <rect x="64" y="76" width="120" height="44" fill="#161118" stroke="#ede6e3" />
          <rect x="184" y="76" width="76" height="44" fill="#1c151f" stroke="#46323d" />
          <rect x="108" y="48" width="8" height="14" fill="#09070a" stroke="none" />
          <rect x="204" y="48" width="8" height="14" fill="#09070a" stroke="none" />
          <rect x="148" y="72" width="16" height="8" fill="#09070a" stroke="none" />
        </g>
      )}
    </svg>
  );
}
