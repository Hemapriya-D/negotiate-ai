import { motion } from 'framer-motion'
import { Clock3, ShieldCheck, Scale3d, Building2, Mic, Bot, FlaskConical, Store } from 'lucide-react'
import { impact, futureScope, roadmap } from '../data/content'

const impactIcons = [Clock3, ShieldCheck, Scale3d, Building2]
const scopeIcons = [Mic, Bot, FlaskConical, Store]

export default function FutureScope() {
  return (
    <section id="future" className="relative px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="eyebrow">Impact &amp; future scope</span>
          <h2 className="section-heading mt-4">What it does today. Where it goes next.</h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Immediate impact */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="glass rounded-2xl p-7 sm:p-8"
          >
            <h3 className="font-mono text-[11px] uppercase tracking-widest text-electric-400">
              Immediate impact
            </h3>
            <ul className="mt-5 flex flex-col gap-5">
              {impact.map((item, i) => {
                const Icon = impactIcons[i]
                return (
                  <li key={item.title} className="flex items-start gap-3">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-electric-400" strokeWidth={1.8} />
                    <div>
                      <p className="font-display text-base font-semibold text-ink">{item.title}</p>
                      <p className="mt-0.5 text-sm text-ink-muted">{item.body}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </motion.div>

          {/* Future scope */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass rounded-2xl p-7 sm:p-8"
          >
            <h3 className="font-mono text-[11px] uppercase tracking-widest text-violet-400">
              Future scope
            </h3>
            <ul className="mt-5 flex flex-col gap-5">
              {futureScope.map((item, i) => {
                const Icon = scopeIcons[i]
                return (
                  <li key={item.title} className="flex items-start gap-3">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-violet-400" strokeWidth={1.8} />
                    <div>
                      <p className="font-display text-base font-semibold text-ink">{item.title}</p>
                      <p className="mt-0.5 text-sm text-ink-muted">{item.body}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        </div>

        {/* Roadmap timeline */}
        <div className="mt-16">
          <h3 className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">Roadmap</h3>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {roadmap.map((r, i) => (
              <motion.div
                key={r.phase}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass glass-hover relative rounded-2xl p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-cyan_glow-400">{r.phase}</span>
                  {i < roadmap.length - 1 && (
                    <span className="hidden font-mono text-ink-faint lg:inline">&rarr;</span>
                  )}
                </div>
                <h4 className="mt-3 font-display text-lg font-semibold text-ink">{r.title}</h4>
                <p className="mt-2 text-xs uppercase tracking-wide text-ink-faint">{r.when}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
