import { motion } from 'framer-motion'
import { ChevronDown, MonitorSmartphone, Cpu, Database } from 'lucide-react'
import { architectureLayers } from '../data/content'

const [frontend, ...rest] = architectureLayers
const dataLayer = rest[rest.length - 1]
const engineSteps = rest.slice(0, rest.length - 1)

const groupMeta = [
  { icon: MonitorSmartphone, label: 'Layer 1 · Frontend' },
  { icon: Cpu, label: 'Layer 2 · AI engine' },
  { icon: Database, label: 'Layer 3 · Data' },
]

export default function Architecture() {
  return (
    <section id="architecture" className="relative px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="eyebrow">System architecture</span>
          <h2 className="section-heading mt-4">
            Three layers — frontend, AI engine, data — one continuous flow.
          </h2>
        </motion.div>

        <div className="mt-14 flex flex-col gap-6">
          {/* Layer 1: Frontend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="glass glass-hover rounded-2xl p-6"
          >
            <div className="flex items-center gap-2">
              {(() => {
                const Icon = groupMeta[0].icon
                return <Icon className="h-4 w-4 text-electric-400" />
              })()}
              <span className="font-mono text-[11px] uppercase tracking-widest text-electric-400">
                {groupMeta[0].label}
              </span>
            </div>
            <h3 className="mt-3 font-display text-lg font-semibold text-ink">{frontend.label}</h3>
            <p className="mt-1 text-sm leading-relaxed text-ink-muted">{frontend.detail}</p>
          </motion.div>

          <ChevronDown className="mx-auto h-5 w-5 text-ink-faint" />

          {/* Layer 2: AI engine — nested flow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="glass rounded-2xl border-electric-400/20 p-6 sm:p-8"
          >
            <div className="flex items-center gap-2">
              {(() => {
                const Icon = groupMeta[1].icon
                return <Icon className="h-4 w-4 text-violet-400" />
              })()}
              <span className="font-mono text-[11px] uppercase tracking-widest text-violet-400">
                {groupMeta[1].label}
              </span>
            </div>

            <div className="mt-5 flex flex-col gap-3">
              {engineSteps.map((step, i) => (
                <div key={step.label}>
                  <div className="glass-hover flex flex-col gap-1 rounded-xl bg-white/[0.03] p-4 sm:flex-row sm:items-baseline sm:gap-4">
                    <span className="font-mono text-xs text-cyan_glow-400">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h4 className="font-display text-sm font-semibold text-ink">{step.label}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-ink-muted">{step.detail}</p>
                    </div>
                  </div>
                  {i < engineSteps.length - 1 && (
                    <ChevronDown className="mx-auto my-1 h-3.5 w-3.5 text-ink-faint/60" />
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          <ChevronDown className="mx-auto h-5 w-5 text-ink-faint" />

          {/* Layer 3: Data */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass glass-hover rounded-2xl p-6"
          >
            <div className="flex items-center gap-2">
              {(() => {
                const Icon = groupMeta[2].icon
                return <Icon className="h-4 w-4 text-cyan_glow-400" />
              })()}
              <span className="font-mono text-[11px] uppercase tracking-widest text-cyan_glow-400">
                {groupMeta[2].label}
              </span>
            </div>
            <h3 className="mt-3 font-display text-lg font-semibold text-ink">{dataLayer.label}</h3>
            <p className="mt-1 text-sm leading-relaxed text-ink-muted">{dataLayer.detail}</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
