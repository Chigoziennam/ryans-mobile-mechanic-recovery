import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { BellRing, CalendarClock, Check, ShieldCheck, Zap } from 'lucide-react'
import { BIZ } from '../lib/salon'
import { cleanReg, iso, prettyDateLong, reminderWhatsApp, useBooking, type Reminder } from '../lib/booking'
import { Reveal, Section } from './ui'

type Kind = 'MOT' | 'Service'

/** Days (and a friendly status) between now and a due date. */
function useCountdown(due: string) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 60_000)
    return () => clearInterval(t)
  }, [])
  return useMemo(() => {
    if (!due) return null
    const dueMs = new Date(due + 'T23:59:59').getTime()
    const days = Math.ceil((dueMs - now) / 86_400_000)
    return { days }
  }, [due, now])
}

/** A UK-style number plate input. */
function PlateInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex overflow-hidden rounded-lg border-2 border-black/60 shadow-lg">
      <span className="flex items-center bg-[#003399] px-2 py-3 font-display text-[0.6rem] font-bold uppercase text-white sm:px-2.5">
        <span className="leading-none">
          <span className="block text-champagne-300">★</span>
          GB
        </span>
      </span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value.toUpperCase())}
        placeholder="YOUR REG"
        maxLength={9}
        aria-label="Vehicle registration"
        className="plate w-full min-w-0 px-3 py-2.5 text-center text-2xl outline-none placeholder:text-black/40 sm:text-3xl"
        style={{ letterSpacing: '0.08em' }}
      />
    </div>
  )
}

export default function MotReminder() {
  const { addReminder } = useBooking()
  const [kind, setKind] = useState<Kind>('MOT')
  const [reg, setReg] = useState('')
  const [due, setDue] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [saved, setSaved] = useState<Reminder | null>(null)
  const [error, setError] = useState('')

  const countdown = useCountdown(due)
  const minDate = iso(new Date())

  const status = useMemo(() => {
    if (!countdown) return null
    const d = countdown.days
    if (d < 0) return { tone: 'red', head: `${Math.abs(d)} days overdue`, sub: `Your ${kind} looks overdue — driving without a valid MOT can void your insurance. Let’s sort it.` }
    if (d === 0) return { tone: 'red', head: 'Due today', sub: `Your ${kind} is due today. Cutting it fine — book a pre-${kind === 'MOT' ? 'MOT check' : 'service'} now.` }
    if (d <= 30) return { tone: 'amber', head: `${d} days to go`, sub: `Your ${kind} is coming up. A pre-${kind === 'MOT' ? 'MOT check' : 'service'} now means no last-minute panic.` }
    return { tone: 'green', head: `${d} days to go`, sub: `Plenty of time. Set a reminder and we’ll nudge you before it creeps up.` }
  }, [countdown, kind])

  const toneRing =
    status?.tone === 'red' ? 'border-coral-400/50 bg-coral-400/[0.06]' : status?.tone === 'amber' ? 'border-champagne-400/50 bg-champagne-400/[0.06]' : 'border-emerald-500/40 bg-emerald-500/[0.05]'
  const toneText = status?.tone === 'red' ? 'text-coral-400' : status?.tone === 'amber' ? 'text-champagne-300' : 'text-emerald-400'

  const submit = () => {
    if (!reg.trim()) return setError('Pop your reg in first.')
    if (!due) return setError(`Add the date your ${kind} is due.`)
    if (!name.trim() || phone.replace(/\D/g, '').length < 7) return setError('We need a name and number to send the reminder to.')
    setError('')
    const r = addReminder({ reg, kind, due, name: name.trim(), phone: phone.trim() })
    window.open(reminderWhatsApp(r), '_blank', 'noopener')
    setSaved(r)
  }

  return (
    <div id="reminder" className="relative overflow-hidden border-y border-white/8 bg-white/[0.015]">
      <div aria-hidden className="blueprint pointer-events-none absolute inset-0 opacity-40" />
      <div aria-hidden className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-champagne-400/10 blur-[120px]" />
      <Section
        eyebrow="Never fail an MOT again"
        title={
          <>
            Free MOT &amp; service <span className="gold">reminders.</span>
          </>
        }
        lead="Enter your reg and when your MOT or service is due — see a live countdown, and opt in to a reminder that goes straight to us so we can nudge you (and get you booked in for a pre-MOT check before it’s too late). No missed dates, no last-minute fails."
        className="!pb-10"
      >
        <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr] lg:items-start">
          {/* the tool */}
          <Reveal>
            <div className="glass-strong chrome-edge rounded-2xl p-5 sm:p-7">
              {!saved ? (
                <>
                  <div className="mb-5 inline-flex rounded-lg border border-white/10 bg-shell-200 p-1">
                    {(['MOT', 'Service'] as Kind[]).map((k) => (
                      <button
                        key={k}
                        onClick={() => setKind(k)}
                        className={`rounded-md px-4 py-2 text-sm font-semibold transition ${kind === k ? 'bg-rose-500 text-shell-50' : 'text-plum-500 hover:text-plum-900'}`}
                      >
                        {k}
                      </button>
                    ))}
                  </div>

                  <label className="mb-1.5 block font-mono text-[0.66rem] font-bold uppercase tracking-[0.2em] text-plum-500">
                    Your vehicle
                  </label>
                  <PlateInput value={reg} onChange={setReg} />

                  <label className="mb-1.5 mt-5 block font-mono text-[0.66rem] font-bold uppercase tracking-[0.2em] text-plum-500">
                    {kind} due date
                  </label>
                  <div className="relative">
                    <CalendarClock size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-plum-400" />
                    <input
                      type="date"
                      min={minDate}
                      value={due}
                      onChange={(e) => setDue(e.target.value)}
                      className="field !pl-11 [color-scheme:dark]"
                      aria-label={`${kind} due date`}
                    />
                  </div>

                  {/* live countdown */}
                  {status && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`mt-5 flex items-center gap-4 rounded-xl border p-4 ${toneRing}`}
                    >
                      <div className="text-center">
                        <p className={`font-display text-4xl font-extrabold tabular-nums ${toneText}`}>
                          {Math.abs(countdown!.days)}
                        </p>
                        <p className="font-mono text-[0.58rem] uppercase tracking-widest text-plum-500">days</p>
                      </div>
                      <div className="min-w-0">
                        <p className={`font-display text-sm font-bold uppercase ${toneText}`}>{status.head}</p>
                        <p className="mt-0.5 text-xs leading-snug text-plum-500">{status.sub}</p>
                      </div>
                    </motion.div>
                  )}

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <input className="field" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
                    <input className="field" placeholder="Mobile number" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />
                  </div>

                  {error && <p className="mt-3 text-sm font-medium text-coral-400">{error}</p>}

                  <button onClick={submit} className="btn-gold mt-5 w-full !py-3.5 text-base">
                    <BellRing size={17} /> Set my {kind} reminder
                  </button>
                  <p className="mt-3 text-center text-[0.7rem] text-plum-400">
                    Opens WhatsApp with your reminder pre-filled — send it and we’ll make sure you’re nudged in good time.
                  </p>
                </>
              ) : (
                <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-champagne-300 to-champagne-500 text-shell-50">
                    <Check size={32} />
                  </span>
                  <h3 className="h-display mt-5 text-2xl">Reminder set</h3>
                  <div className="mx-auto mt-4 inline-block">
                    <span className="plate rounded-md px-4 py-1.5 text-xl">{cleanReg(saved.reg)}</span>
                  </div>
                  <p className="mt-4 text-sm text-plum-500">
                    {saved.kind} due <span className="font-semibold text-plum-800">{prettyDateLong(saved.due)}</span>. If your
                    WhatsApp didn’t open, tap below to send it to us.
                  </p>
                  <a href={reminderWhatsApp(saved)} target="_blank" rel="noreferrer noopener" className="btn-primary mt-5 w-full !py-3">
                    Send my reminder
                  </a>
                  <button onClick={() => { setSaved(null); setReg(''); setDue(''); setName(''); setPhone('') }} className="mt-3 text-xs text-plum-500 transition hover:text-plum-900">
                    Set another
                  </button>
                </motion.div>
              )}
            </div>
          </Reveal>

          {/* why + the automation ask */}
          <div className="space-y-4">
            <Reveal delay={0.08}>
              <div className="card">
                <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-rose-500/12 text-rose-400">
                  <ShieldCheck size={19} />
                </span>
                <h3 className="font-display text-lg font-bold uppercase text-plum-900">Why it matters</h3>
                <p className="mt-2 text-sm leading-relaxed text-plum-500">
                  Drive on an expired MOT and your insurance can be void. Miss a service and a small fix becomes a big bill.
                  A nudge in good time — plus a mobile pre-check — means neither happens.
                </p>
              </div>
            </Reveal>

            {/*
              No n8n workflow ships with this build. The reminder is captured on the
              page and delivered on WhatsApp — real and useful today, with no
              server, key or running cost. Fully automated per-customer reminders
              (scheduled texts to every customer before their date) are ONE env var
              away IF the mechanic says yes. That's the question this card asks — same
              pattern as every REACHLY build.
            */}
            <Reveal delay={0.15}>
              <div className="rounded-2xl border-2 border-dashed border-champagne-400/50 bg-champagne-400/[0.05] p-6">
                <p className="eyebrow mb-2 !text-champagne-300">One question for Ryan</p>
                <h3 className="font-display text-xl font-bold uppercase leading-snug text-plum-900">
                  Want this fully automated for every customer?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-plum-600">
                  Right now the reminder lands with you on WhatsApp — real, and free to run. Say the word and we wire it up
                  so every customer’s MOT and service dates are tracked automatically, with a friendly text sent before each
                  one — no phone-tapping, more repeat work. Built when you want it, not before.
                </p>
                <a href={`tel:${BIZ.phone}`} className="btn-gold mt-5 w-full !py-3">
                  <Zap size={16} /> Talk it through
                </a>
                <p className="mt-3 text-center text-[0.7rem] text-plum-400">{BIZ.phonePretty}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>
    </div>
  )
}
