import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

export function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  className = '',
}: {
  id?: string
  eyebrow?: string
  title?: React.ReactNode
  lead?: React.ReactNode
  children?: React.ReactNode
  className?: string
}) {
  return (
    <section id={id} className={`relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28 ${className}`}>
      {(eyebrow || title || lead) && (
        <motion.header
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 max-w-2xl"
        >
          {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
          {title && <h2 className="h-display text-3xl text-balance sm:text-5xl">{title}</h2>}
          {lead && <p className="mt-4 text-base leading-relaxed text-plum-600 sm:text-lg">{lead}</p>}
        </motion.header>
      )}
      {children}
    </section>
  )
}

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function Stars({ n = 5, size = 14 }: { n?: number; size?: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: n }).map((_, i) => (
        <Star key={i} size={size} className="fill-champagne-400 text-champagne-400" />
      ))}
    </div>
  )
}

/**
 * The mark — an AMBER RECOVERY BEACON on a midnight tile.
 *
 * The business has no printed logo beyond a round "Mobile Mechanic" seal, so this
 * is built from what it IS: a 24-hour mobile mechanic AND recovery service — the
 * rotating amber BEACON of a recovery truck, throwing light on the roadside at
 * night, sat on a steel base. Everything is SOLID shapes inside a solid midnight
 * tile so the whole thing survives at 16px in a browser tab — the failure mode of
 * line-art logos this kit has hit before. It mirrors public/mark.svg exactly.
 */
/** The amber lens dome — vertical sides up to y31, semicircle cap peaking at y23. */
const DOME = 'M24 40 L24 31 A8 8 0 0 1 40 31 L40 40 Z'

export function Logo({ size = 40, className = '', glint = true }: { size?: number; className?: string; glint?: boolean }) {
  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden rounded-[28%] ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 64 64" width={size} height={size} role="img" aria-label="Ryan's Mobile Mechanic & Recovery">
        <defs>
          <linearGradient id="mTile" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1a2440" />
            <stop offset="100%" stopColor="#05070d" />
          </linearGradient>
          <linearGradient id="mBeacon" x1="0.25" y1="0" x2="0.75" y2="1">
            <stop offset="0%" stopColor="#ffd27a" />
            <stop offset="46%" stopColor="#ffa51e" />
            <stop offset="100%" stopColor="#f08a0a" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="64" height="64" rx="18" fill="url(#mTile)" />
        {/* flashing light beams either side of the beacon */}
        <polygon points="22,25 12,20 12,30" fill="#ffa51e" opacity="0.55" />
        <polygon points="42,25 52,20 52,30" fill="#ffa51e" opacity="0.55" />
        {/* the amber beacon lens */}
        <path d={DOME} fill="url(#mBeacon)" stroke="#a85f04" strokeWidth="1" strokeLinejoin="round" />
        {/* lens highlight */}
        <path d="M28 39 L28 31 A4 4 0 0 1 33 30" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.6" strokeLinecap="round" />
        {/* steel base + mounting foot */}
        <rect x="20" y="40" width="24" height="5" rx="2" fill="#9db2d1" />
        <rect x="27" y="45" width="10" height="4" rx="1.5" fill="#6b7f9f" />
        <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="17.4" fill="none" stroke="rgba(157,178,209,0.22)" strokeWidth="1.5" />
      </svg>
      {glint && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 animate-glint bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />
      )}
    </span>
  )
}

/** The business name, styled bold — "Ryan's" picked out in amber. */
export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`font-display font-extrabold uppercase tracking-tight text-plum-900 ${className}`}>
      <span className="gilt">Ryan&rsquo;s</span> Mobile Mechanic &amp; Recovery
    </span>
  )
}

/** Compact two-line lockup for the nav, where the full name would wrap. */
export function NavLockup() {
  return (
    <span className="leading-none">
      <span className="block font-display text-[1.05rem] font-extrabold uppercase tracking-tight text-plum-900 sm:text-[1.2rem]">
        <span className="gilt">Ryan&rsquo;s</span> Mobile Mechanic
      </span>
      <span className="mt-0.5 block font-mono text-[0.55rem] font-bold uppercase tracking-[0.2em] text-rose-400">
        &amp; Recovery · Droylsden · 24/7
      </span>
    </span>
  )
}

export function Glow({ className = '' }: { className?: string }) {
  return <div aria-hidden className={`pointer-events-none absolute rounded-full blur-[120px] ${className}`} />
}

/**
 * Every fact on this site carries the place it came from. Prospects check, and a
 * citation next to a claim is worth more than the claim.
 */
export function SourceTag({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[0.6rem] font-bold uppercase tracking-wider text-plum-500 ${className}`}
    >
      {children}
    </span>
  )
}
