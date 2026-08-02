import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, MessageCircle } from 'lucide-react'
import { BIZ } from '../lib/salon'
import { Reveal, Section } from './ui'

/**
 * The questions Ryan actually gets asked — walked from the reviews, the listing
 * and the way people describe car faults. Every answer here is one Rev can also
 * give in chat, worded the same way, including the honest "we don't do that" and
 * "priced once we've seen it" ones.
 */
const WA = BIZ.phonePretty

const GROUPS: { group: string; items: { q: string; a: string }[] }[] = [
  {
    group: 'Before you call',
    items: [
      {
        q: 'How much will it cost?',
        a: `We don’t publish prices, and that’s deliberate: a fair quote depends on your car and what’s actually wrong. The price is confirmed with you up front — before any work starts — so there are no surprises, and reviewers specifically mention fair, reasonable pricing and no hidden costs. Send your reg and the symptom to ${WA} and you’ll get a real figure fast.`,
      },
      {
        q: 'Is there a call-out charge?',
        a: `Any call-out and job price is confirmed with you up front, before Ryan sets off — so you can decide with all the numbers in front of you. Rather than quote a figure here that might be wrong for your car, send your reg and what’s wrong to ${WA} and you’ll get a real one.`,
      },
      {
        q: 'What should I tell you when I call?',
        a: 'Your reg, where the car is (a postcode’s ideal), and what it’s doing — a noise, a warning light, won’t start, or you need recovering. The more you can describe, the faster we can help and the closer the quote.',
      },
    ],
  },
  {
    group: 'Where & when',
    items: [
      {
        q: 'Do you come to me?',
        a: `Yes — that’s the whole point. We’re a mobile mechanic and recovery service based in Droylsden (${BIZ.postcode}), covering East Manchester. There’s no garage to visit; we come to your home, work or the roadside.`,
      },
      {
        q: 'How far do you travel?',
        a: `${BIZ.coverageBlurb}`,
      },
      {
        q: 'Are you really open 24 hours?',
        a: 'Yes — open 24 hours, 7 days a week, on Google and in practice. A breakdown at 3am, a no-start before an early shift, a Sunday recovery: that’s exactly what this number is for. Ring or WhatsApp any time and we’ll tell you how soon we can be there.',
      },
    ],
  },
  {
    group: 'What we do — and don’t',
    items: [
      {
        q: 'Do you do recovery and towing?',
        a: 'Yes — it’s half the name. If the car can’t be fixed where it sits, or can’t safely be driven, we recover it to your home or a garage, any hour of the day or night. Tell us where the car is and where it needs to go.',
      },
      {
        q: 'What do you actually fix?',
        a: 'Mobile breakdown call-outs, 24/7 recovery, diagnostics and fault-finding, brakes (pads, discs, calipers), batteries, starting and charging faults, suspension and general repairs, and servicing — all at your home, work or the roadside. Recovery, brakes and on-the-spot diagnostics are the jobs our reviews mention most.',
      },
      {
        q: 'Can you do my MOT?',
        a: 'We can’t issue the MOT certificate — that needs a test centre with a ramp and DVSA kit. What we DO is a pre-MOT check at your place: we run through the common fails and fix them so you pass first time. There’s also a free MOT reminder on this page.',
      },
      {
        q: 'Do you do bodywork, windscreens or keys?',
        a: 'No — bodywork and paint, windscreen/glass replacement, valeting and car keys are all specialist jobs better done elsewhere, so we’ll point you the right way. We stick to the mechanical and electrical work (and recovery) we do well.',
      },
      {
        q: 'What about a timing belt, clutch or tyres?',
        a: `Those are ones to run past Ryan directly — he’ll tell you whether he can do it mobile and what’s involved, rather than us guessing. Drop a message on ${WA} with your reg.`,
      },
    ],
  },
  {
    group: 'Booking & reminders',
    items: [
      {
        q: 'How do I book a call-out?',
        a: `Right here on the site — the “Book a call-out” buttons let you pick the job, enter your reg and where the car is, and choose a time. It goes straight to Ryan on WhatsApp. Prefer to talk first? Ring ${WA}.`,
      },
      {
        q: 'Can you come out in an emergency?',
        a: 'If you’re somewhere dangerous — a live carriageway, or there’s smoke or fuel — get clear and call 999 first. Once you’re safe, ring us and we’ll get to you as fast as we can, any hour — we’re 24/7. Broken down but safe? That’s a normal call-out or recovery.',
      },
      {
        q: 'How does the MOT reminder work?',
        a: 'Pop in your reg and your MOT or service date and you’ll see a live countdown. Opt in and the reminder comes to us so we can nudge you in good time — and get you booked for a pre-check before it’s due.',
      },
    ],
  },
]

function Row({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-white/8 last:border-0">
      <button onClick={onToggle} aria-expanded={open} className="flex w-full items-start justify-between gap-4 py-4 text-left">
        <span className={`text-[0.95rem] font-semibold transition ${open ? 'text-rose-400' : 'text-plum-800'}`}>{q}</span>
        <ChevronDown size={17} className={`mt-0.5 shrink-0 text-plum-400 transition-transform duration-300 ${open ? 'rotate-180 text-rose-400' : ''}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 pr-8 text-sm leading-relaxed text-plum-600">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FaqWall() {
  const [open, setOpen] = useState<string | null>('How much will it cost?')
  const total = GROUPS.reduce((n, g) => n + g.items.length, 0)

  return (
    <Section
      id="faq"
      eyebrow="Asked and answered"
      title={
        <>
          The {total} questions <span className="gilt">people actually ask</span>
        </>
      }
      lead="Rev answers all of these in chat too, worded the same way — including the ones where the honest answer is “that’s not us” or “it’s priced once we’ve seen the car”."
    >
      <div className="grid gap-5 lg:grid-cols-2">
        {GROUPS.map((g, gi) => (
          <Reveal key={g.group} delay={gi * 0.06}>
            <div className="glass h-full rounded-2xl p-6 sm:p-7">
              <h3 className="eyebrow mb-2">{g.group}</h3>
              <div>
                {g.items.map((it) => (
                  <Row key={it.q} q={it.q} a={it.a} open={open === it.q} onToggle={() => setOpen(open === it.q ? null : it.q)} />
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2}>
        <button
          onClick={() => window.dispatchEvent(new Event('rev:open'))}
          className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-2xl border border-dashed border-rose-500/50 bg-rose-500/[0.05] p-6 text-sm font-semibold text-plum-800 transition hover:border-rose-500 hover:bg-rose-500/[0.08]"
        >
          <MessageCircle size={18} className="text-rose-400" />
          Not here? Ask Rev — it knows what we do, and it’ll say so when it’s one for Ryan.
        </button>
      </Reveal>
    </Section>
  )
}
