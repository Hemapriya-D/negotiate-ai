import { motion } from 'framer-motion'
import { ArrowRight, PlayCircle, Handshake, TrendingUp, TrendingDown } from 'lucide-react'

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2">
        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="eyebrow">Autonomous negotiation intelligence</span>

          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] text-ink sm:text-5xl md:text-6xl">
            One AI engine.
            <br />
            <span className="text-gradient">Every negotiation.</span>
          </h1>

          <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-ink-muted sm:text-lg">
            NegotiateAI reads context, picks a strategy, and closes the deal — across pricing, vendor
            contracts, hiring offers, customer retention, and any scenario you define. Assisted or fully
            autonomous, powered by a single adaptive engine.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-electric-500 to-violet-500 px-6 py-3 font-body text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.03]"
            >
              Request a demo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#solution"
              className="glass glass-hover inline-flex items-center gap-2 rounded-full px-6 py-3 font-body text-sm font-semibold text-ink"
            >
              <PlayCircle className="h-4 w-4 text-electric-400" />
              See how it works
            </a>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-white/[0.08] pt-6">
            <div>
              <dt className="font-display text-2xl font-bold text-ink">5</dt>
              <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-ink-faint">Platforms</dd>
            </div>
            <div>
              <dt className="font-display text-2xl font-bold text-ink">1</dt>
              <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-ink-faint">Shared engine</dd>
            </div>
            <div>
              <dt className="font-display text-2xl font-bold text-ink">24/7</dt>
              <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-ink-faint">Autonomous</dd>
            </div>
          </dl>
        </motion.div>

        {/* Signature visual: two offers converging on a matched deal */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto h-[380px] w-full max-w-md sm:h-[420px]"
        >
          <span className="glass absolute left-1/2 top-0 -translate-x-1/2 rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-cyan_glow-400">
            AI negotiating…
          </span>

          {/* connecting lines */}
          <svg viewBox="0 0 400 380" className="absolute inset-0 h-full w-full">
            <line
              x1="70" y1="120" x2="200" y2="190"
              stroke="url(#lineGrad1)" strokeWidth="2" strokeDasharray="6 6"
              className="animate-dash"
            />
            <line
              x1="330" y1="120" x2="200" y2="190"
              stroke="url(#lineGrad2)" strokeWidth="2" strokeDasharray="6 6"
              className="animate-dash"
            />
            <defs>
              <linearGradient id="lineGrad1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#4C7FFF" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#4C7FFF" stopOpacity="0.7" />
              </linearGradient>
              <linearGradient id="lineGrad2" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#9B5CFF" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#9B5CFF" stopOpacity="0.7" />
              </linearGradient>
            </defs>
          </svg>

          {/* Buyer card */}
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="glass absolute left-0 top-[14%] w-44 rounded-2xl p-4 shadow-glass"
          >
            <div className="flex items-center gap-2 text-ink-muted">
              <TrendingDown className="h-4 w-4 text-electric-400" />
              <span className="font-mono text-[11px] uppercase tracking-wider">Buyer opens</span>
            </div>
            <p className="mt-2 font-display text-xl font-semibold text-ink">$40 / unit</p>
            <p className="mt-1 text-xs text-ink-faint">Bulk order, 12-month term</p>
          </motion.div>

          {/* Seller card */}
          <motion.div
            initial={{ x: 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="glass absolute right-0 top-[14%] w-44 rounded-2xl p-4 shadow-glass"
          >
            <div className="flex items-center gap-2 text-ink-muted">
              <TrendingUp className="h-4 w-4 text-violet-400" />
              <span className="font-mono text-[11px] uppercase tracking-wider">Seller opens</span>
            </div>
            <p className="mt-2 font-display text-xl font-semibold text-ink">$65 / unit</p>
            <p className="mt-1 text-xs text-ink-faint">Standard pricing tier</p>
          </motion.div>

          {/* Matched deal node */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.1, type: 'spring' }}
            className="absolute left-1/2 top-[48%] -translate-x-1/2"
          >
            <div className="relative flex flex-col items-center">
              <div className="absolute h-24 w-24 animate-pulseGlow rounded-full bg-gradient-to-r from-electric-500 to-violet-500 opacity-40 blur-xl" />
              <div className="glass relative flex h-24 w-24 flex-col items-center justify-center rounded-full border-electric-400/40 text-center">
                <Handshake className="h-6 w-6 text-cyan_glow-400" />
                <span className="mt-1 font-display text-sm font-bold text-ink">$52</span>
              </div>
              <span className="mt-3 rounded-full bg-white/[0.06] px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Deal matched · 4 rounds
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
