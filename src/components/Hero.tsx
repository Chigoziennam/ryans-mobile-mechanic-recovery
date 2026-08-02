import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Check, MapPin, Phone, Zap } from 'lucide-react'
import { BIZ, RATINGS, REVIEW_TAGS, SERVICE_COUNT, openStatus } from '../lib/salon'
import { Stars } from './ui'

/** A stylised diagnostic console — built from the REAL Google review keyword tags. */
function DiagnosticConsole() {
  const tags = REVIEW_TAGS.slice(0, 6)
  return (
    <div className="glass-strong chrome-edge relative overflow-hidden rounded-2xl p-5 sm:p-6">
      {/* scan line */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden opacity-60">
        <div className="absolute inset-x-0 h-24 animate-scan bg-gradient-to-b from-transparent via-rose-500/12 to-transparent" />
      </div>
      <div className="relative">
        <div className="flex items-center justify-between border-b border-white/8 pb-3">
          <span className="flex items-center gap-2 font-mono text-[0.7rem] font-bold uppercase tracking-[0.2em] text-plum-500">
            <span className="flex h-2 w-2">
              <span className="absolute inline-flex h-2 w-2 animate-pulseRing rounded-full bg-rose-500" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500" />
            </span>
            Live diagnostic
          </span>
          <span className="font-mono text-[0.7rem] text-plum-400">ON-BOARD · OK</span>
        </div>

        <div className="mt-4 space-y-2.5">
          {tags.map((t, i) => (
            <motion.div
              key={t.label}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.12, duration: 0.4 }}
              className="flex items-center gap-3"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-rose-500/12 text-rose-400">
                <Check size={13} />
              </span>
              <span className="flex-1 text-sm font-medium text-plum-700">{t.label}</span>
              <span className="rounded-md border border-white/8 px-2 py-0.5 font-mono text-[0.66rem] font-bold text-champagne-300">
                ×{t.count}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="mt-5 flex items-center gap-3 rounded-xl border border-white/8 bg-shell-200/70 p-3"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-rose-400 to-rose-600 text-white">
            <Zap size={17} />
          </span>
          <p className="text-[0.78rem] leading-snug text-plum-500">
            <span className="font-bold text-plum-800">What people actually say about us</span> — counted from our real
            Google reviews. No stock, no spin.
          </p>
        </motion.div>
      </div>
    </div>
  )
}

export default function Hero() {
  const status = openStatus()
  return (
    <section className="relative overflow-hidden pt-[74px]">
      {/* A real customer photo of a roadside call-out, heavily darkened for texture. */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <img src="/photos/work/brake-hub.jpg" alt="" className="h-full w-full object-cover opacity-[0.10]" />
        <div className="absolute inset-0 bg-gradient-to-b from-shell-100/70 via-shell-100/90 to-shell-100" />
      </div>
      <div aria-hidden className="blueprint pointer-events-none absolute inset-0 opacity-[0.5]" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-rose-500/10 blur-[130px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className={`absolute inline-flex h-full w-full animate-pulseRing rounded-full ${status.open ? 'bg-emerald-500' : 'bg-champagne-400'}`} />
              <span className={`relative inline-flex h-2 w-2 rounded-full ${status.open ? 'bg-emerald-500' : 'bg-champagne-400'}`} />
            </span>
            <span className="font-semibold text-plum-800">{status.label}</span>
            <span className="text-plum-300">|</span>
            <span className="flex items-center gap-1 text-plum-500">
              <MapPin size={12} className="text-rose-400" /> Droylsden, M43
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="h-display text-[2.7rem] leading-[0.95] text-balance sm:text-[3.6rem] lg:text-[4rem]"
          >
            Broken down?
            <br />
            We come to
            <br />
            <span className="gilt">you — 24/7.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 max-w-lg text-base leading-relaxed text-plum-600 sm:text-lg"
          >
            {BIZ.blurb}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link to="/book" className="btn-primary group !px-7 !py-3.5 text-base">
              Book a call-out
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </Link>
            <a href={`tel:${BIZ.phone}`} className="btn-ghost !px-6 !py-3.5 text-base">
              <Phone size={17} className="text-rose-400" />
              {BIZ.phonePretty}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/8 pt-6"
          >
            {RATINGS.map((r) => (
              <a key={r.source} href={r.url} target="_blank" rel="noreferrer noopener" className="group flex items-center gap-3">
                <span className="h-display text-3xl text-plum-900">{r.score.toFixed(1)}</span>
                <span className="leading-tight">
                  <Stars size={12} />
                  <span className="mt-0.5 block text-xs text-plum-500 group-hover:text-rose-400">
                    {r.count} reviews on {r.source}
                  </span>
                </span>
              </a>
            ))}
            <span className="text-xs leading-tight text-plum-500">
              {SERVICE_COUNT} services
              <br />
              <span className="text-plum-400">all mobile · we come to you</span>
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <DiagnosticConsole />
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="mt-3.5 flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3 backdrop-blur"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-rose-500/12 text-lg">🔧</span>
            <p className="text-[0.78rem] leading-snug text-plum-500">
              <span className="font-bold uppercase tracking-[0.14em] text-rose-400">No forecourt ·</span> every job is done
              on your driveway, at work, or the roadside — and priced only after we’ve seen the car.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
