import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Check, MapPin, MessageCircle, Phone, Search, Sparkles, Truck } from 'lucide-react'
import { BIZ, CATEGORIES, QUOTE_LABEL, SERVICES, type CategoryId } from '../lib/salon'
import { TIME_WINDOWS, bookingWhatsApp, openDays, prettyDate, prettyDateLong, useBooking, type Booking } from '../lib/booking'

/**
 * On-site call-out booking. Everything stays on this site: pick a real job, enter
 * your reg and where the car is, pick a preferred day and time-window (this
 * business is 24/7, so every day and overnight windows are offered, nothing is
 * faked), and your details. That becomes a request Ryan confirms; it's saved for
 * the owner view and delivered on WhatsApp, pre-filled.
 */
export default function Book() {
  const { draft, setDraft, service, confirm, resetDraft } = useBooking()
  const [cat, setCat] = useState<CategoryId>((service?.cat as CategoryId) ?? 'recovery')
  const [q, setQ] = useState('')
  const [done, setDone] = useState<Booking | null>(null)
  const [error, setError] = useState('')

  const days = useMemo(() => openDays(14), [])

  useEffect(() => {
    if (service && !draft.date) setDraft({ date: days[0] })
  }, [service, draft.date, days, setDraft])

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase()
    if (!needle) return SERVICES.filter((s) => s.cat === cat)
    return SERVICES.filter((s) => `${s.name} ${s.desc} ${(s.signals ?? []).join(' ')}`.toLowerCase().includes(needle))
  }, [cat, q])

  const submit = () => {
    if (!service) return setError('Pick what’s wrong first.')
    if (!draft.reg.trim()) return setError('Add your vehicle reg.')
    if (!draft.location.trim()) return setError('Tell us where the car is (a postcode is ideal).')
    if (!draft.date || !draft.window) return setError('Choose a preferred day and time.')
    if (!draft.name.trim() || draft.phone.replace(/\D/g, '').length < 7) return setError('We need a name and a working number so we can confirm.')
    const b = confirm('website')
    if (!b) return setError('Something’s missing — check the steps above.')
    window.open(bookingWhatsApp(b), '_blank', 'noopener')
    setDone(b)
    resetDraft()
  }

  if (done) return <Confirmed booking={done} />

  return (
    <div className="mx-auto max-w-4xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <Link to="/" className="mb-6 inline-flex items-center gap-1.5 text-sm text-plum-500 transition hover:text-plum-900">
        <ArrowLeft size={15} /> Back to the site
      </Link>

      <h1 className="h-display text-3xl sm:text-5xl">Book a call-out</h1>
      <p className="mt-3 max-w-xl text-plum-600">
        Tell us what’s wrong, your reg and where the car is, and pick a time. It goes straight to Ryan, and we confirm the
        details and the price with you — we’re out 24 hours, any day.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          {/* 1 — the job */}
          <div className="glass-strong rounded-2xl p-5 sm:p-7">
            <h2 className="h-display text-xl">1 · What’s wrong?</h2>

            <div className="relative mt-4">
              <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-plum-400" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search a symptom or job…"
                className="field !py-3 !pl-11"
                aria-label="Search jobs"
              />
            </div>

            {!q.trim() && (
              <div className="no-bar -mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-2">
                {CATEGORIES.map((c) => (
                  <button key={c.id} onClick={() => setCat(c.id)} className={`chip shrink-0 ${cat === c.id ? 'chip-on' : ''}`}>
                    {c.short}
                  </button>
                ))}
              </div>
            )}

            <div className="mt-4 max-h-[22rem] space-y-2 overflow-y-auto pr-1">
              {list.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setDraft({ serviceId: s.id })}
                  className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${
                    draft.serviceId === s.id ? 'border-rose-500 bg-rose-500/[0.08]' : 'border-white/10 bg-white/[0.03] hover:border-rose-500/50 hover:bg-white/[0.06]'
                  }`}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-plum-900">{s.name}</span>
                    <span className="mt-0.5 block text-xs text-plum-500">{s.desc}</span>
                  </span>
                  <span className="shrink-0 font-mono text-[0.6rem] font-bold uppercase text-champagne-300">Quote</span>
                </button>
              ))}
              {list.length === 0 && (
                <p className="py-8 text-center text-sm text-plum-500">
                  Nothing matches “{q.trim()}”. Not sure what to call it? Pick “General Fault-Finding”, or ask Rev.
                </p>
              )}
            </div>
          </div>

          {/* 2 — vehicle & location */}
          <AnimatePresence>
            {service && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass-strong rounded-2xl p-5 sm:p-7">
                <h2 className="h-display text-xl">2 · Your vehicle & location</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block font-mono text-[0.62rem] font-bold uppercase tracking-widest text-plum-500">Reg</label>
                    <input
                      className="field plate !text-center !text-xl !tracking-[0.08em] placeholder:!text-black/40"
                      placeholder="YOUR REG"
                      maxLength={9}
                      value={draft.reg}
                      onChange={(e) => setDraft({ reg: e.target.value.toUpperCase() })}
                      aria-label="Vehicle registration"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono text-[0.62rem] font-bold uppercase tracking-widest text-plum-500">Where’s the car?</label>
                    <input
                      className="field"
                      placeholder="Postcode or area"
                      value={draft.location}
                      onChange={(e) => setDraft({ location: e.target.value })}
                      autoComplete="postal-code"
                      aria-label="Where the car is"
                    />
                  </div>
                </div>
                <p className="mt-2 text-xs text-plum-400">A postcode helps us confirm we cover you and get to you fast.</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 3 — day & time window */}
          <AnimatePresence>
            {service && draft.reg.trim() && draft.location.trim() && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass-strong rounded-2xl p-5 sm:p-7">
                <h2 className="h-display text-xl">3 · Preferred day & time</h2>
                <p className="mt-1 text-xs text-plum-500">We’re open 24 hours, 7 days — this is what suits you; Ryan confirms the exact time.</p>

                <div className="no-bar -mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-2">
                  {days.map((d) => {
                    const on = draft.date === d
                    return (
                      <button
                        key={d}
                        onClick={() => setDraft({ date: d })}
                        className={`w-[4.8rem] shrink-0 rounded-xl border px-2 py-3 text-center transition ${
                          on ? 'border-rose-500 bg-rose-500/[0.1]' : 'border-white/10 bg-white/[0.03] hover:border-rose-500/50'
                        }`}
                      >
                        <span className="block text-[0.65rem] uppercase tracking-wider text-plum-400">{prettyDate(d).split(' ')[0]}</span>
                        <span className="block font-display text-lg font-extrabold text-plum-900">{prettyDate(d).split(' ')[1]}</span>
                        <span className="block text-[0.6rem] text-plum-400">{prettyDate(d).split(' ')[2]}</span>
                      </button>
                    )
                  })}
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {TIME_WINDOWS.map((t) => (
                    <button
                      key={t}
                      onClick={() => setDraft({ window: t })}
                      className={`rounded-xl border px-2 py-3 text-xs font-semibold transition ${
                        draft.window === t ? 'border-rose-500 bg-rose-500 font-bold text-shell-50' : 'border-white/10 bg-white/[0.03] text-plum-700 hover:border-rose-500/50'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 4 — details */}
          <AnimatePresence>
            {service && draft.reg.trim() && draft.location.trim() && draft.date && draft.window && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass-strong rounded-2xl p-5 sm:p-7">
                <h2 className="h-display text-xl">4 · Your details</h2>
                <div className="mt-4 space-y-3">
                  <input className="field" placeholder="Your name" value={draft.name} onChange={(e) => setDraft({ name: e.target.value })} autoComplete="name" />
                  <input className="field" placeholder="Mobile number" inputMode="tel" value={draft.phone} onChange={(e) => setDraft({ phone: e.target.value })} autoComplete="tel" />
                  <textarea
                    className="field min-h-[84px] resize-y"
                    placeholder="What’s it doing? Any noise, warning light, when it started, make & model…"
                    value={draft.notes}
                    onChange={(e) => setDraft({ notes: e.target.value })}
                  />
                </div>

                {error && <p className="mt-3 text-sm font-medium text-coral-400">{error}</p>}

                <button onClick={submit} className="btn-primary mt-5 w-full !py-4 text-base">
                  <MessageCircle size={17} /> Send this to us
                </button>
                <p className="mt-3 text-center text-[0.7rem] text-plum-400">
                  Opens WhatsApp with your call-out pre-filled — send it and we’ll confirm the time and price from there.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* summary rail */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="glass rounded-2xl p-6">
            <p className="eyebrow mb-4">Your call-out</p>
            {service ? (
              <>
                <h2 className="font-display text-xl font-bold uppercase text-plum-900">{service.name}</h2>
                <p className="mt-1 font-mono text-[0.72rem] font-bold uppercase tracking-wide text-champagne-300">{QUOTE_LABEL}</p>
                {service.signals && (
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/8 pt-4">
                    {service.signals.map((v) => (
                      <span key={v} className="rounded-md border border-white/8 bg-white/[0.03] px-2 py-1 text-[0.64rem] text-plum-500">
                        {v}
                      </span>
                    ))}
                  </div>
                )}
                <div className="mt-4 space-y-2 border-t border-white/8 pt-4 text-sm">
                  <Row label="Reg" value={draft.reg || '—'} mono />
                  <Row label="Where" value={draft.location || '—'} />
                  <Row label="When" value={draft.date && draft.window ? `${prettyDate(draft.date)} · ${draft.window}` : '—'} />
                </div>
              </>
            ) : (
              <p className="text-sm text-plum-500">Pick what’s wrong on the left and it shows up here.</p>
            )}

            <div className="mt-5 flex gap-2.5 rounded-xl bg-white/[0.03] p-3.5 text-xs text-plum-500">
              <Truck size={14} className="mt-0.5 shrink-0 text-rose-400" />
              <span>We come to you — home, work or roadside, across East Manchester, any hour.</span>
            </div>
            <div className="mt-2.5 flex gap-2.5 rounded-xl bg-white/[0.03] p-3.5 text-xs text-plum-500">
              <Phone size={14} className="mt-0.5 shrink-0 text-rose-400" />
              <span>In a hurry? Call us on {BIZ.phonePretty}.</span>
            </div>
          </div>

          <button
            onClick={() => window.dispatchEvent(new Event('rev:open'))}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-rose-500/50 bg-rose-500/[0.05] p-4 text-xs font-semibold text-plum-700 transition hover:border-rose-500"
          >
            <Sparkles size={14} className="text-rose-400" /> Not sure what’s wrong? Ask Rev
          </button>
        </aside>
      </div>
    </div>
  )
}

function Row({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex justify-between gap-3">
      <span className="text-plum-500">{label}</span>
      <span className={`text-right font-semibold text-plum-900 ${mono ? 'font-mono uppercase' : ''}`}>{value}</span>
    </div>
  )
}

function Confirmed({ booking }: { booking: Booking }) {
  return (
    <div className="mx-auto max-w-2xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 16 }}
        className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-rose-600 text-shell-50 shadow-petal"
      >
        <Check size={38} />
      </motion.div>

      <h1 className="h-display mt-6 text-center text-3xl sm:text-4xl">Call-out sent</h1>
      <p className="mt-3 text-center text-plum-600">
        Reference <span className="font-mono font-bold text-rose-400">{booking.ref}</span>. If WhatsApp didn’t open, tap
        below to send it — we’ll confirm your time and price from there.
      </p>

      <div className="glass-strong mt-8 rounded-2xl p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="h-display text-xl">{booking.serviceName}</h2>
          <span className="plate rounded-md px-3 py-1 text-lg">{booking.reg}</span>
        </div>
        <p className="mt-3 text-sm text-plum-500">
          <span className="font-semibold text-plum-800">{prettyDateLong(booking.date)}</span> · {booking.window}
        </p>
        <p className="mt-1 text-sm text-plum-500">
          <MapPin size={13} className="mr-1 inline text-rose-400" />
          {booking.location} · {QUOTE_LABEL.toLowerCase()}
        </p>
        {booking.notes && <p className="mt-3 rounded-xl bg-white/[0.03] p-3 text-sm italic text-plum-600">“{booking.notes}”</p>}
      </div>

      <a href={bookingWhatsApp(booking)} target="_blank" rel="noreferrer noopener" className="btn-gold mt-4 w-full !py-3.5">
        <MessageCircle size={16} /> Send my call-out on WhatsApp
      </a>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/" className="btn-primary flex-1">
          Back to the site
        </Link>
        <Link to="/owner" className="btn-ghost flex-1">
          See the owner view
        </Link>
      </div>
    </div>
  )
}
