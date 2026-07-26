import { motion } from 'framer-motion'
import { Tag, Handshake, Users, RefreshCcw, Wand2 } from 'lucide-react'
import { platforms } from '../data/content'

const iconMap: Record<string, typeof Tag> = { Tag, Handshake, Users, RefreshCcw, Wand2 }

export default function Platforms() {
  return (
    <section id="platforms" className="relative px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="eyebrow">Five AI platforms</span>
          <h2 className="section-heading mt-4">Every negotiation domain, one engine underneath.</h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {platforms.map((p, i) => {
            const Icon = iconMap[p.icon] ?? Tag
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className={`glass glass-hover relative overflow-hidden rounded-2xl p-6 ${
                  i === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <span className="font-mono text-xs text-ink-faint">{p.id}</span>
                <div className="mt-3 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-electric-500/20 to-violet-500/20">
                  <Icon className="h-5 w-5 text-electric-300" strokeWidth={1.8} />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">{p.name}</h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-cyan_glow-400">
                  {p.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{p.body}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
