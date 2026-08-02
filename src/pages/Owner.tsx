import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, BellRing, CalendarCheck, Check, MessageSquare, PhoneCall } from 'lucide-react'
import { BIZ } from '../lib/salon'
import { prettyDate, useBooking, type Lead } from '../lib/booking'

/**
 * The owner view — everything the site and Rev captured, from Ryan's side:
 * call-out requests, MOT/service reminders customers opted into, and every
 * question Rev answered while he was under a car. Reads a ledger in the browser,
 * so the whole demo runs with no server.
 */
const INTENT_STYLE: Record<Lead['intent'], string> = {
  price: 'bg-champagne-400/15 text-champagne-300 border-champagne-400/30',
  booking: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
  hours: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
  location: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  handoff: 'bg-coral-400/15 text-coral-400 border-coral-400/30',
  other: 'bg-white/[0.05] text-plum-500 border-white/10',
}

export default function Owner() {
  const { bookings, reminders, leads, markLead } = useBooking()

  const timeAgo = (ts: number) => {
    const m = Math.round((Date.now() - ts) / 60000)
    if (m < 1) return 'just now'
    if (m < 60) return `${m}m ago`
    const h = Math.round(m / 60)
    if (h < 24) return `${h}h ago`
    return `${Math.round(h / 24)}d ago`
  }

  const stats = useMemo(
    () => ({
      requests: bookings.length,
      reminders: reminders.length,
      answered: leads.length,
      handoffs: leads.filter((l) => l.intent === 'handoff' && !l.handled).length,
    }),
    [bookings, reminders, leads],
  )

  return (
    <div className="mx-auto max-w-5xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <Link to="/" className="mb-6 inline-flex items-center gap-1.5 text-sm text-plum-500 transition hover:text-plum-900">
        <ArrowLeft size={15} /> Back to the site
      </Link>

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Owner view · {BIZ.short}</p>
          <h1 className="h-display mt-2 text-3xl sm:text-4xl">Your call-out inbox 👋</h1>
          <p className="mt-2 text-plum-600">Every call-out, reminder and question the site and Rev handled while you were under a car.</p>
        </div>
        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/[0.08] px-3.5 py-1.5 text-xs font-semibold text-emerald-400">
          Live · updates as they come in
        </span>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat icon={<CalendarCheck size={17} />} label="Call-out requests" value={String(stats.requests)} sub="Sent to your WhatsApp" accent />
        <Stat icon={<BellRing size={17} />} label="Reminders set" value={String(stats.reminders)} sub="MOT & service dates" />
        <Stat icon={<MessageSquare size={17} />} label="Questions answered" value={String(stats.answered)} sub="Instantly, any hour" />
        <Stat icon={<PhoneCall size={17} />} label="Need you" value={String(stats.handoffs)} sub="Flagged for a call back" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section>
          <h2 className="h-display mb-4 text-xl">Call-out requests</h2>
          {bookings.length === 0 ? (
            <Empty text="No requests yet." cta={<Link to="/book" className="btn-ghost !px-5 !py-2.5 text-xs">Make a test request &rarr;</Link>} />
          ) : (
            <ul className="space-y-2.5">
              {bookings.map((b, i) => (
                <motion.li key={b.ref} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="glass rounded-xl p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-plum-900">{b.name}</p>
                      <p className="truncate text-sm text-plum-600">{b.serviceName}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="font-mono text-sm font-bold text-rose-400">{prettyDate(b.date)}</p>
                      <p className="text-xs text-plum-500">{b.window}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-white/8 pt-3 text-[0.68rem]">
                    <span className="plate rounded px-2 py-0.5 text-xs">{b.reg}</span>
                    <span className="rounded-md border border-white/10 px-2 py-0.5 text-plum-500">{b.location}</span>
                    <span className="rounded-md border border-white/10 px-2 py-0.5 text-plum-500">{b.phone}</span>
                    <span className="ml-auto font-mono text-plum-400">{b.ref}</span>
                  </div>
                  {b.notes && <p className="mt-2 text-xs italic text-plum-500">“{b.notes}”</p>}
                </motion.li>
              ))}
            </ul>
          )}

          <h2 className="h-display mb-4 mt-8 text-xl">MOT &amp; service reminders</h2>
          {reminders.length === 0 ? (
            <Empty
              text="No reminders yet."
              cta={
                <Link to="/?s=reminder" className="btn-ghost !px-5 !py-2.5 text-xs">
                  Try the reminder tool &rarr;
                </Link>
              }
            />
          ) : (
            <ul className="space-y-2.5">
              {reminders.map((r, i) => (
                <motion.li key={r.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="glass flex items-center gap-3 rounded-xl p-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-champagne-400/15 text-champagne-300">
                    <BellRing size={16} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-plum-900">
                      {r.name} · <span className="font-mono uppercase text-plum-600">{r.reg}</span>
                    </p>
                    <p className="text-xs text-plum-500">{r.kind} due {prettyDate(r.due)} · {r.phone}</p>
                  </div>
                  <span className="rounded-md border border-champagne-400/30 bg-champagne-400/10 px-2 py-0.5 text-[0.62rem] font-semibold text-champagne-300">{r.kind}</span>
                </motion.li>
              ))}
            </ul>
          )}
        </section>

        <section>
          <h2 className="h-display mb-4 text-xl">What people asked Rev</h2>
          {leads.length === 0 ? (
            <Empty
              text="Nothing asked yet."
              cta={
                <button onClick={() => window.dispatchEvent(new Event('rev:open'))} className="btn-ghost !px-5 !py-2.5 text-xs">
                  Ask it something &rarr;
                </button>
              }
            />
          ) : (
            <ul className="space-y-2.5">
              {leads.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className={`glass rounded-xl p-4 ${l.handled ? 'opacity-50' : ''}`}>
                  <div className="flex items-start gap-3">
                    <p className="min-w-0 flex-1 text-sm text-plum-800">“{l.question}”</p>
                    {!l.handled && l.intent === 'handoff' && (
                      <button
                        onClick={() => markLead(l.id)}
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/12 text-plum-500 transition hover:border-emerald-500 hover:text-emerald-400"
                        aria-label="Mark as handled"
                      >
                        <Check size={13} />
                      </button>
                    )}
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-[0.68rem]">
                    <span className={`rounded-md border px-2 py-0.5 font-semibold capitalize ${INTENT_STYLE[l.intent]}`}>{l.intent}</span>
                    <span className="text-plum-400">{timeAgo(l.createdAt)}</span>
                    {l.intent !== 'handoff' && <span className="ml-auto text-emerald-400">answered automatically</span>}
                  </div>
                </motion.li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <p className="mt-10 rounded-2xl border border-white/8 bg-white/[0.02] p-5 text-xs leading-relaxed text-plum-500">
        Demo note: this view reads a ledger in your own browser, so the whole flow works with no server — which is why the
        site can be deployed and shown to you today at no running cost. Switch on the live layer and the same screens fill
        with real WhatsApp threads, automated MOT reminders and review requests.
      </p>
    </div>
  )
}

function Stat({ icon, label, value, sub, accent }: { icon: React.ReactNode; label: string; value: string; sub: string; accent?: boolean }) {
  return (
    <div className={`glass rounded-xl p-5 ${accent ? '!border-rose-500/40 !bg-rose-500/[0.06]' : ''}`}>
      <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${accent ? 'bg-rose-500/20 text-rose-400' : 'bg-white/[0.05] text-rose-400'}`}>{icon}</span>
      <p className="mt-3.5 font-display text-2xl font-extrabold text-plum-900">{value}</p>
      <p className="text-xs text-plum-600">{label}</p>
      <p className="mt-1 text-[0.68rem] text-plum-400">{sub}</p>
    </div>
  )
}

function Empty({ text, cta }: { text: string; cta: React.ReactNode }) {
  return (
    <div className="glass flex flex-col items-center gap-3 rounded-xl p-10 text-center">
      <p className="text-sm text-plum-500">{text}</p>
      {cta}
    </div>
  )
}
