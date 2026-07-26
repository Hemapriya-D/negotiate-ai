import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Mail, Building2, User, MessageSquare, Send, CheckCircle2, Github, Linkedin } from 'lucide-react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // This form is presentational — wire it up to your form handler or API route.
    setSubmitted(true)
  }

  return (
    <section id="contact" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="eyebrow">Get in touch</span>
          <h2 className="section-heading mt-4">Bring NegotiateAI to your next deal.</h2>
          <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
            Tell us what you negotiate — pricing, vendors, hiring, retention, or something entirely
            your own — and we'll show you the platform live.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          {/* Info column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="glass flex flex-col justify-between rounded-2xl p-7 sm:p-8"
          >
            <div>
              <h3 className="font-display text-lg font-semibold text-ink">Team SYNCORE</h3>
              <p className="mt-1 text-sm text-ink-muted">
                Built for the AI / Machine Learning track — SRM Institute of Science &amp; Technology.
              </p>

              <div className="mt-6 flex items-center gap-3 text-sm text-ink-muted">
                <Mail className="h-4 w-4 text-electric-400" />
                <span>hello@negotiate.ai</span>
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <a
                href="#"
                aria-label="GitHub"
                className="glass glass-hover flex h-10 w-10 items-center justify-center rounded-full"
              >
                <Github className="h-[18px] w-[18px] text-ink-muted" />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="glass glass-hover flex h-10 w-10 items-center justify-center rounded-full"
              >
                <Linkedin className="h-[18px] w-[18px] text-ink-muted" />
              </a>
            </div>
          </motion.div>

          {/* Form column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass rounded-2xl p-7 sm:p-8"
          >
            {submitted ? (
              <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center">
                <CheckCircle2 className="h-10 w-10 text-cyan_glow-400" />
                <p className="mt-4 font-display text-lg font-semibold text-ink">Request sent</p>
                <p className="mt-2 max-w-xs text-sm text-ink-muted">
                  Thanks for reaching out — our team will follow up shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="flex flex-col gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wide text-ink-faint">
                      Name
                    </span>
                    <div className="glass flex items-center gap-2 rounded-xl px-3.5 py-2.5">
                      <User className="h-4 w-4 text-ink-faint" />
                      <input
                        required
                        type="text"
                        name="name"
                        placeholder="Jane Doe"
                        className="w-full bg-transparent text-sm text-ink placeholder:text-ink-faint focus:outline-none"
                      />
                    </div>
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wide text-ink-faint">
                      Work email
                    </span>
                    <div className="glass flex items-center gap-2 rounded-xl px-3.5 py-2.5">
                      <Mail className="h-4 w-4 text-ink-faint" />
                      <input
                        required
                        type="email"
                        name="email"
                        placeholder="jane@company.com"
                        className="w-full bg-transparent text-sm text-ink placeholder:text-ink-faint focus:outline-none"
                      />
                    </div>
                  </label>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wide text-ink-faint">
                    Company
                  </span>
                  <div className="glass flex items-center gap-2 rounded-xl px-3.5 py-2.5">
                    <Building2 className="h-4 w-4 text-ink-faint" />
                    <input
                      type="text"
                      name="company"
                      placeholder="Acme Inc."
                      className="w-full bg-transparent text-sm text-ink placeholder:text-ink-faint focus:outline-none"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wide text-ink-faint">
                    What do you want to negotiate?
                  </span>
                  <div className="glass flex items-start gap-2 rounded-xl px-3.5 py-2.5">
                    <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-ink-faint" />
                    <textarea
                      rows={4}
                      name="message"
                      placeholder="Pricing for our SaaS plans, vendor contracts, salary offers…"
                      className="w-full resize-none bg-transparent text-sm text-ink placeholder:text-ink-faint focus:outline-none"
                    />
                  </div>
                </label>

                <button
                  type="submit"
                  className="group mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-electric-500 to-violet-500 px-6 py-3 font-body text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.02]"
                >
                  Request a demo
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
