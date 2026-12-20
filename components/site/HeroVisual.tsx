'use client';

import { motion, useReducedMotion } from 'framer-motion';

const NODES = [
  { id: 'sistemas', label: 'Sistemas', x: 78, y: 62 },
  { id: 'dados', label: 'Dados', x: 318, y: 48 },
  { id: 'apis', label: 'APIs', x: 352, y: 196 },
  { id: 'auto', label: 'Automação', x: 86, y: 214 },
  { id: 'ia', label: 'Agentes IA', x: 214, y: 268 },
] as const;

const HUB = { x: 214, y: 148 };

export function HeroVisual() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto aspect-[5/4] w-full max-w-lg overflow-hidden rounded-xl border border-white/10 bg-[#0b1322]">
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(56,189,248,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.08) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <svg viewBox="0 0 428 320" className="relative z-10 h-full w-full" role="img" aria-label="Conexões entre sistemas, dados, APIs, automação e agentes de IA">
        {NODES.map((node, index) => (
          <g key={node.id}>
            <line
              x1={HUB.x}
              y1={HUB.y}
              x2={node.x}
              y2={node.y}
              stroke="rgba(56,189,248,0.35)"
              strokeWidth="1.2"
            />
            {!reduce && (
              <circle r="3" fill="#7dd3fc">
                <animateMotion
                  dur={`${3.4 + index * 0.4}s`}
                  repeatCount="indefinite"
                  path={`M${HUB.x},${HUB.y} L${node.x},${node.y}`}
                />
              </circle>
            )}
          </g>
        ))}

        <motion.g
          animate={reduce ? undefined : { scale: [1, 1.04, 1] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: `${HUB.x}px ${HUB.y}px` }}
        >
          <circle cx={HUB.x} cy={HUB.y} r="34" fill="#0f1c33" stroke="#38bdf8" strokeWidth="1.4" />
          <text
            x={HUB.x}
            y={HUB.y + 4}
            textAnchor="middle"
            fill="#e0f2fe"
            fontSize="11"
            fontFamily="ui-monospace, monospace"
          >
            CORE
          </text>
        </motion.g>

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

      <div className="absolute bottom-3 left-3 right-3 z-20 grid grid-cols-3 gap-2">
        {['sync.ok', 'fila.03', 'agente'].map((item) => (
          <div
            key={item}
            className="rounded-md border border-white/10 bg-[#070b14]/80 px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider text-sky-200/80"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
