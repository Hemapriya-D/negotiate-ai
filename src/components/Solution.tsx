import { motion } from 'framer-motion'
import { Tag, Handshake, Users, RefreshCcw, Wand2, Cpu } from 'lucide-react'
import { platforms } from '../data/content'

const iconMap: Record<string, typeof Tag> = { Tag, Handshake, Users, RefreshCcw, Wand2 }

// Pentagon node positions as percentages of a square container (top, right, bottom-right, bottom-left, left)
const nodePositions = [
  { x: 50, y: 13.5 },
  { x: 84.8, y: 38.7 },
  { x: 71.5, y: 79.6 },
  { x: 28.5, y: 79.6 },
  { x: 15.2, y: 38.7 },
]

export default function Solution() {
  return (
    <section id="solution" className="relative px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <span className="eyebrow">Proposed solution</span>
            <h2 className="section-heading mt-4">
              One intelligent platform for every business negotiation.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
              NegotiateAI is a unified AI negotiation system that can assist, or fully autonomously
              handle, real-time decision-making across pricing, vendor negotiations, hiring offers,
              customer retention, and any custom scenario — powered by a single adaptive AI engine.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-faint">
              Every spoke you see feeds the same core: one context engine, one strategy picker, one
              offer generator, one deal tracker. The system gets smarter with every negotiation it
              handles, in any domain.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto aspect-square w-full max-w-[420px]"
          >
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
              <defs>
                <linearGradient id="spoke" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#4C7FFF" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#9B5CFF" stopOpacity="0.25" />
                </linearGradient>
              </defs>
              {nodePositions.map((n, i) => (
                <line
                  key={i}
                  x1={50}
                  y1={50}
                  x2={n.x}
                  y2={n.y}
                  stroke="url(#spoke)"
                  strokeWidth={0.5}
                  strokeDasharray="2 2"
                />
              ))}
            </svg>

            {/* Center hub */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative flex flex-col items-center">
                <div className="absolute h-28 w-28 animate-pulseGlow rounded-full bg-gradient-to-r from-electric-500 to-violet-500 opacity-30 blur-2xl" />
                <div className="glass relative flex h-28 w-28 flex-col items-center justify-center gap-1 rounded-full text-center">
                  <Cpu className="h-6 w-6 text-cyan_glow-400" />
                  <span className="px-2 font-display text-[11px] font-semibold leading-tight text-ink">
                    Shared AI Engine
                  </span>
                </div>
              </div>
            </div>

            {/* Platform nodes */}
            {platforms.map((p, i) => {
              const Icon = iconMap[p.icon] ?? Tag
              const pos = nodePositions[i]
              return (
                <div
                  key={p.id}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                >
                  <div className="glass glass-hover flex w-[92px] flex-col items-center gap-1 rounded-2xl px-2.5 py-3 text-center sm:w-[104px]">
                    <Icon className="h-4 w-4 text-electric-300" strokeWidth={1.8} />
                    <span className="font-mono text-[9.5px] font-medium uppercase leading-tight tracking-wide text-ink sm:text-[10px]">
                      {p.name}
                    </span>
                  </div>
                </div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
