import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, RotateCcw, Stethoscope, Wrench } from 'lucide-react'
import { QUOTE_LABEL, SERVICES, type Service } from '../lib/salon'
import { useBooking } from '../lib/booking'
import { Section } from './ui'

/**
 * "What's that noise?" — three taps from "I don't know what's wrong" to the
 * right job, its real description, and straight to a call-out. The scoring is a
 * plain weighted map over the ACTUAL service list, so it can only ever recommend
 * something we genuinely do — never an invented diagnosis or price.
 */
type Answer = { label: string; sub?: string; weights: Record<string, number> }
type Question = { key: string; q: string; answers: Answer[] }

const QUESTIONS: Question[] = [
  {
    key: 'symptom',
    q: 'What’s the car doing?',
    answers: [
      { label: 'Broken down / stranded', sub: 'Won’t move, or needs recovering', weights: { 'breakdown-recovery': 6, 'breakdown-callout': 5, 'stranded-recovery': 5, 'wont-start': 3 } },
      { label: 'Won’t start', sub: 'Dead, clicking, no crank', weights: { 'wont-start': 6, battery: 5, 'starter-motor': 5, 'jump-start': 5, alternator: 3, 'breakdown-callout': 3 } },
      { label: 'Warning light’s on', sub: 'Engine / ABS / airbag', weights: { 'warning-light': 6, 'fault-finding': 4, 'spark-plugs': 3 } },
      { label: 'Making a noise', sub: 'Squeal, knock, hum, click', weights: { 'brake-pads': 4, suspension: 4, driveshaft: 4, 'brake-discs': 3, 'exhaust-leaks': 3 } },
      { label: 'Feels wrong to drive', sub: 'Bouncy, pulling, spongy, vibrating', weights: { suspension: 4, steering: 4, 'brake-discs': 4, driveshaft: 4, 'brake-fluid': 3 } },
      { label: 'Just needs a service / MOT', sub: 'Routine upkeep', weights: { 'oil-service': 5, 'full-service': 5, 'pre-mot-check': 5 } },
    ],
  },
  {
    key: 'where',
    q: 'Where does it seem to be coming from?',
    answers: [
      { label: 'Starting & battery', sub: 'Slow crank, flat, no start', weights: { battery: 5, alternator: 4, 'starter-motor': 4, 'jump-start': 4, 'wont-start': 3 } },
      { label: 'The brakes', sub: 'Squeal, grind, soft pedal, pulling', weights: { 'brake-pads': 5, 'brake-discs': 4, 'brake-calipers': 4, 'brake-fluid': 4 } },
      { label: 'Wheels & suspension', sub: 'Knock over bumps, hum at speed', weights: { suspension: 5, steering: 4 } },
      { label: 'Driveline / under power', sub: 'Vibration, clicking on lock, exhaust', weights: { driveshaft: 5, 'exhaust-leaks': 3, 'breakdown-callout': 1 } },
      { label: 'It can’t be driven', sub: 'Needs recovering or moving', weights: { 'breakdown-recovery': 5, 'stranded-recovery': 4, 'transport-move': 3 } },
      { label: 'No idea', sub: 'That’s fine — we’ll find it', weights: { 'fault-finding': 5, 'warning-light': 3, 'full-service': 2 } },
    ],
  },
  {
    key: 'urgency',
    q: 'How urgent is it?',
    answers: [
      { label: 'I’m stuck now', sub: 'Roadside or won’t move', weights: { 'breakdown-recovery': 6, 'breakdown-callout': 6, 'wont-start': 5, 'stranded-recovery': 5, 'jump-start': 4, 'home-callout': 2 } },
      { label: 'Getting worse', sub: 'Want it seen soon', weights: { 'fault-finding': 3, 'home-callout': 3, 'brake-pads': 2, suspension: 2 } },
      { label: 'Planning ahead', sub: 'No rush', weights: { 'oil-service': 3, 'full-service': 3, 'pre-mot-check': 3, 'home-callout': 2 } },
    ],
  },
]

function recommend(picks: number[]): Service[] {
  const score = new Map<string, number>()
  QUESTIONS.forEach((q, qi) => {
    const pick = picks[qi]
    if (pick === undefined) return
    for (const [id, v] of Object.entries(q.answers[pick]?.weights ?? {})) score.set(id, (score.get(id) ?? 0) + v)
  })
  return SERVICES.filter((s) => score.has(s.id))
    .sort((a, b) => (score.get(b.id) ?? 0) - (score.get(a.id) ?? 0))
    .slice(0, 3)
}

export default function Quiz() {
  const [step, setStep] = useState(0)
  const [picks, setPicks] = useState<number[]>([])
  const navigate = useNavigate()
  const { setDraft } = useBooking()

  const book = (id: string) => {
    setDraft({ serviceId: id })
    navigate('/book')
  }

  const done = step >= QUESTIONS.length
  const results = useMemo(() => (done ? recommend(picks) : []), [done, picks])

  const choose = (i: number) => {
    const next = [...picks]
    next[step] = i
    setPicks(next)
    setStep(step + 1)
  }

  return (
    <Section
      id="quiz"
      eyebrow="What’s that noise?"
      title="Diagnose it in 3 taps"
      lead="Not sure what’s wrong or what to call it? Answer three quick questions and we’ll point you to the likely job — then straight to a call-out. It’s a steer, not a diagnosis: Ryan confirms it (and the price) when he sees the car."
    >
      <div className="glass-strong chrome-edge relative overflow-hidden rounded-2xl p-6 sm:p-10">
        <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-rose-500/12 blur-[80px]" />

        <div className="relative mb-8 flex items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/8">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-rose-500 to-champagne-400"
              animate={{ width: `${(Math.min(step, QUESTIONS.length) / QUESTIONS.length) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
          <span className="font-mono text-xs font-bold tabular-nums text-plum-400">
            {Math.min(step + (done ? 0 : 1), QUESTIONS.length)}/{QUESTIONS.length}
          </span>
        </div>

        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.28 }} className="relative">
              <h3 className="h-display text-2xl sm:text-3xl">{QUESTIONS[step].q}</h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {QUESTIONS[step].answers.map((a, i) => (
                  <button
                    key={a.label}
                    onClick={() => choose(i)}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-5 text-left transition hover:-translate-y-0.5 hover:border-rose-500 hover:bg-white/[0.06] active:scale-[0.99]"
                  >
                    <span className="block font-semibold text-plum-900">{a.label}</span>
                    {a.sub && <span className="mt-1 block text-xs text-plum-500">{a.sub}</span>}
                  </button>
                ))}
              </div>
              {step > 0 && (
                <button onClick={() => setStep(step - 1)} className="mt-6 inline-flex items-center gap-1.5 text-sm text-plum-500 transition hover:text-plum-900">
                  <ArrowLeft size={15} /> Back
                </button>
              )}
            </motion.div>
          ) : (
            <motion.div key="results" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="relative">
              <div className="mb-6 flex items-center gap-2">
                <Stethoscope size={18} className="text-rose-400" />
                <h3 className="h-display text-2xl sm:text-3xl">Likely culprits</h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {results.map((s, i) => (
                  <motion.article
                    key={s.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className={`flex flex-col rounded-xl border p-5 ${i === 0 ? 'border-rose-500 bg-rose-500/[0.06]' : 'border-white/10 bg-white/[0.03]'}`}
                  >
                    {i === 0 && (
                      <span className="mb-2 inline-block w-fit rounded-md bg-rose-500 px-2.5 py-0.5 font-mono text-[0.56rem] font-bold uppercase tracking-wider text-shell-50">
                        Most likely
                      </span>
                    )}
                    <h4 className="font-display text-lg font-bold uppercase leading-tight text-plum-900">{s.name}</h4>
                    <p className="mt-1.5 flex-1 text-xs leading-relaxed text-plum-500">{s.desc}</p>
                    <p className="mt-3 font-mono text-[0.68rem] font-bold uppercase tracking-wide text-champagne-300">{QUOTE_LABEL}</p>
                    <button onClick={() => book(s.id)} className={`mt-4 w-full ${i === 0 ? 'btn-primary' : 'btn-ghost'}`}>
                      <Wrench size={15} /> Book this in
                    </button>
                  </motion.article>
                ))}
              </div>

              <p className="mt-5 rounded-xl border border-white/8 bg-white/[0.02] p-4 text-xs leading-relaxed text-plum-500">
                This is a pointer, not a promise — car faults love to hide behind other faults. Book a call-out and Ryan
                confirms what it actually is (and the price) before any work starts.
              </p>

              <button
                onClick={() => {
                  setPicks([])
                  setStep(0)
                }}
                className="mt-4 inline-flex items-center gap-1.5 text-sm text-plum-500 transition hover:text-plum-900"
              >
                <RotateCcw size={15} /> Start again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>
  )
}
