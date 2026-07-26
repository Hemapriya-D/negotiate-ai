import { motion } from 'framer-motion'
import { Layers, Wand2, Bot } from 'lucide-react'
import { innovations } from '../data/content'

const icons = [Layers, Wand2, Bot]

export default function Innovation() {
  return (
    <section id="innovation" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="eyebrow">Innovation &amp; novelty</span>
          <h2 className="section-heading mt-4">Three things no existing AI negotiator has done.</h2>
        </motion.div>

        <div className="mt-14 flex flex-col gap-5">
          {innovations.map((item, i) => {
            const Icon = icons[i]
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass glass-hover grid grid-cols-1 gap-5 rounded-2xl p-7 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-electric-500/25 to-violet-500/25">
                  <Icon className="h-6 w-6 text-electric-300" strokeWidth={1.7} />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
                    {item.body}
                  </p>
                </div>
                <span className="w-fit whitespace-nowrap rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-cyan_glow-400 sm:justify-self-end">
                  {item.compare}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
