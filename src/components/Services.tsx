import { useDeferredValue, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Car, Cog, Disc3, Gauge, Search, Siren, ScanLine, Truck, Wrench, X, Zap } from 'lucide-react'
import { CATEGORIES, QUOTE_LABEL, SERVICE_COUNT, SERVICES, countIn, type CategoryId } from '../lib/salon'
import { useBooking } from '../lib/booking'
import { Reveal, Section } from './ui'

const ICONS: Record<string, typeof Wrench> = {
  siren: Siren,
  scan: ScanLine,
  zap: Zap,
  disc: Disc3,
  car: Car,
  cog: Cog,
  wrench: Wrench,
  truck: Truck,
  gauge: Gauge,
}

const TAG_STYLE: Record<string, string> = {
  popular: 'bg-rose-500/15 text-rose-400 border-rose-500/40',
  diagnostic: 'bg-champagne-400/15 text-champagne-300 border-champagne-400/40',
  emergency: 'bg-coral-400/15 text-coral-400 border-coral-400/40',
}

/**
 * Everything we do, search-first. There are NO prices — this business quotes
 * after seeing the car — so every card says what it fixes and what's involved,
 * and routes to a call-out where the mechanic gives a real figure.
 */
export default function Services() {
  const [cat, setCat] = useState<CategoryId>('recovery')
  const [q, setQ] = useState('')
  const query = useDeferredValue(q)
  const navigate = useNavigate()
  const { setDraft } = useBooking()

  const searching = query.trim().length > 0

  const list = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return SERVICES.filter((s) => s.cat === cat)
    return SERVICES.filter((s) => {
      const hay = `${s.name} ${s.desc} ${(s.signals ?? []).join(' ')} ${CATEGORIES.find((c) => c.id === s.cat)?.label ?? ''}`.toLowerCase()
      return hay.includes(needle)
    })
  }, [cat, query])

  const active = CATEGORIES.find((c) => c.id === cat)

  const book = (id: string) => {
    setDraft({ serviceId: id })
    navigate('/book')
  }

  return (
    <Section
      id="services"
      eyebrow="What we do"
      title={
        <>
          Mobile repairs &amp; recovery, <span className="gilt">done at your door.</span>
        </>
      }
      lead="24/7 recovery &amp; towing, breakdown call-outs, diagnostics, brakes, batteries, general repairs and servicing — all done at your door, day or night. We don’t publish prices because a fair quote depends on your car and what’s actually wrong; instead, every job is priced up front once we’ve seen it. Search what’s bugging your car:"
    >
      <Reveal>
        <div className="relative mb-6">
          <Search size={18} className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-plum-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search a symptom or job — “won’t start”, “grinding brakes”, “warning light”, “alternator”"
            className="field !rounded-full !py-4 !pr-12"
            style={{ paddingLeft: '3.25rem' }}
            aria-label="Search what we do"
          />
          {q && (
            <button
              onClick={() => setQ('')}
              className="absolute right-4 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/[0.06] text-plum-500 transition hover:bg-rose-500 hover:text-white"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </Reveal>

      {!searching && (
        <div className="no-bar -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {CATEGORIES.map((c) => {
            const Icon = ICONS[c.icon] ?? Wrench
            return (
              <button
                key={c.id}
                onClick={() => setCat(c.id)}
                className={`chip flex shrink-0 items-center gap-1.5 !py-2.5 ${cat === c.id ? 'chip-on' : ''}`}
                aria-pressed={cat === c.id}
              >
                <Icon size={14} />
                {c.short}
                <span className={`ml-0.5 ${cat === c.id ? 'text-white/70' : 'text-plum-400'}`}>{countIn(c.id)}</span>
              </button>
            )
          })}
        </div>
      )}

      <Reveal>
        <p className="mb-6 max-w-2xl text-sm leading-relaxed text-plum-600">
          {searching ? (
            <>
              <span className="font-semibold text-plum-900">{list.length}</span>{' '}
              {list.length === 1 ? 'job' : 'jobs'} matching “{query.trim()}”.
            </>
          ) : (
            active?.blurb
          )}
        </p>
      </Reveal>

      <AnimatePresence mode="wait">
        <motion.div
          key={searching ? `q:${query}` : cat}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {list.map((s) => (
            <article key={s.id} className="card group flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-[1.05rem] font-bold uppercase leading-snug tracking-tight text-plum-900">
                  {s.name}
                </h3>
                {s.tag && (
                  <span
                    className={`shrink-0 rounded-md border px-2 py-1 font-mono text-[0.56rem] font-bold uppercase tracking-wider ${TAG_STYLE[s.tag]}`}
                  >
                    {s.tag}
                  </span>
                )}
              </div>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-plum-500">{s.desc}</p>

              {s.signals && s.signals.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {s.signals.map((v) => (
                    <span
                      key={v}
                      className="rounded-md border border-white/8 bg-white/[0.03] px-2.5 py-1 text-[0.66rem] font-medium text-plum-500"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-5 flex items-end justify-between gap-3 border-t border-white/8 pt-4">
                <p className="font-mono text-[0.72rem] font-bold uppercase tracking-wide text-champagne-300">{QUOTE_LABEL}</p>
                <button onClick={() => book(s.id)} className="btn-ghost !px-4 !py-2 text-xs group-hover:border-rose-500">
                  Get a quote
                </button>
              </div>
            </article>
          ))}

          {list.length === 0 && (
            <div className="col-span-full rounded-2xl border border-dashed border-white/15 p-10 text-center">
              <p className="font-display text-lg font-bold uppercase text-plum-900">Nothing here matches “{query.trim()}”.</p>
              <p className="mt-2 text-sm text-plum-500">
                It might just be worded differently — or it could be one for Ryan to look at. Ask Rev and it’ll tell
                you if it’s us, or hand it straight over.
              </p>
              <button
                onClick={() => window.dispatchEvent(new Event('rev:open'))}
                className="btn-primary mt-5 !px-6 !py-2.5 text-xs"
              >
                Ask Rev about it
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <Reveal delay={0.1}>
        <p className="mt-8 rounded-2xl border border-white/8 bg-white/[0.02] p-5 text-xs leading-relaxed text-plum-500">
          {SERVICE_COUNT} common jobs across {CATEGORIES.length} areas — the list mirrors what people bring us on Google. No
          prices are shown on purpose: a mobile mechanic can’t quote fairly without knowing your car and the fault, so you
          get a real figure (call-out plus the job) before any work starts. Whatever it is, just describe the symptom.
        </p>
      </Reveal>
    </Section>
  )
}
