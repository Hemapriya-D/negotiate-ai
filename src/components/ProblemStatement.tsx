import { motion } from 'framer-motion'
import { TrendingDown, UserMinus, Clock, PuzzleIcon, Wallet, Sparkles } from 'lucide-react'
import { problems } from '../data/content'

const icons = [TrendingDown, UserMinus, Clock, PuzzleIcon, Wallet, Sparkles]

export default function ProblemStatement() {
  return (
    <section id="problem" className="relative px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="eyebrow">Problem statement</span>
          <h2 className="section-heading mt-4">
            Business negotiations are slow, inconsistent, and human-dependent.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
            Every day, businesses lose time and money because negotiation relies entirely on human
            availability, skill, and emotion — with no intelligent system to assist or automate it.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((p, i) => {
            const Icon = icons[i % icons.length]
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="glass glass-hover rounded-2xl p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06]">
                  <Icon className="h-5 w-5 text-electric-400" strokeWidth={1.8} />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{p.body}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
