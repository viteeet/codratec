'use client';

const NODES = [
  { id: 'sistemas', label: 'Sistemas', x: 78, y: 62 },
  { id: 'dados', label: 'Dados', x: 318, y: 48 },
  { id: 'apis', label: 'APIs', x: 352, y: 196 },
  { id: 'auto', label: 'Automação', x: 86, y: 214 },
  { id: 'ia', label: 'Agentes IA', x: 214, y: 268 },
] as const;

const HUB = { x: 214, y: 148 };

export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-[5/4] w-full max-w-lg overflow-hidden rounded-xl border border-white/10 bg-[#0b1322] pb-6">
      <svg viewBox="0 0 428 320" className="relative z-10 h-full w-full" role="img" aria-label="Diagrama de integração entre sistemas, dados, APIs, automação e agentes de IA">
        {NODES.map((node) => (
          <line
            key={node.id}
            x1={HUB.x}
            y1={HUB.y}
            x2={node.x}
            y2={node.y}
            stroke="rgba(56,189,248,0.35)"
            strokeWidth="1.2"
          />
        ))}

        <circle cx={HUB.x} cy={HUB.y} r="34" fill="#0f1c33" stroke="#38bdf8" strokeWidth="1.4" />
        <text
          x={HUB.x}
          y={HUB.y + 4}
          textAnchor="middle"
          fill="#e0f2fe"
          fontSize="11"
          fontFamily="ui-monospace, monospace"
        >
          sistema
        </text>

        {NODES.map((node) => (
          <g key={`${node.id}-label`}>
            <rect
              x={node.x - 46}
              y={node.y - 16}
              width="92"
              height="32"
              rx="6"
              fill="#101a2d"
              stroke="rgba(148,163,184,0.28)"
            />
            <text
              x={node.x}
              y={node.y + 4}
              textAnchor="middle"
              fill="#dbeafe"
              fontSize="11"
              fontFamily="ui-sans-serif, system-ui"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
      <p className="absolute bottom-3 left-4 font-mono text-[11px] text-slate-500">fluxo de integração</p>
    </div>
  );
}
