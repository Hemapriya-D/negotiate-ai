import { Hexagon } from 'lucide-react'

const links = [
  { href: '#problem', label: 'Problem' },
  { href: '#solution', label: 'Solution' },
  { href: '#platforms', label: 'Platforms' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] px-6 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 sm:flex-row sm:justify-between">
        <a href="#top" className="flex items-center gap-2 font-display font-semibold text-ink">
          <Hexagon className="h-5 w-5 text-electric-400" />
          Negotiate<span className="text-gradient">AI</span>
        </a>

        <ul className="flex flex-wrap items-center justify-center gap-6">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm text-ink-muted transition-colors hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="text-center font-mono text-xs text-ink-faint sm:text-right">
          Built by Team SYNCORE
          <br />© {new Date().getFullYear()} NegotiateAI. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
