import { MapPin, MessageSquare, Truck, Wrench } from 'lucide-react'
import { BIZ, WORK_PHOTOS } from '../lib/salon'
import { whatsappFor } from '../lib/booking'
import { Reveal, Section, SourceTag } from './ui'

const STEPS = [
  {
    n: '01',
    icon: MessageSquare,
    title: 'Tell us what it’s doing',
    body: 'Call or WhatsApp us with your reg and the symptom — a noise, a light, won’t start. We’ll tell you if it’s a job for us and confirm the call-out and price up front.',
  },
  {
    n: '02',
    icon: Truck,
    title: 'We come to you — any hour',
    body: 'Home, work or the roadside, day or night — we’re 24/7. No dropping the car off, no courtesy-car queue: Ryan brings the workshop to your driveway.',
  },
  {
    n: '03',
    icon: Wrench,
    title: 'Fixed — or recovered',
    body: 'Diagnosed properly and repaired there and then wherever we can, so you’re back on the road the same visit. And if it genuinely can’t be driven, we recover it home or to a garage.',
  },
]

export default function HowItWorks() {
  return (
    <div id="how" className="relative overflow-hidden border-y border-white/8 bg-white/[0.015]">
      <div aria-hidden className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-rose-500/10 blur-[110px]" />
      <div aria-hidden className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-champagne-400/8 blur-[110px]" />
      <Section
        eyebrow="How it works"
        title={
          <>
            No garage. No drop-off. <span className="gilt">We come to you.</span>
          </>
        }
        lead={BIZ.story}
        className="!pb-10"
      >
        <div className="grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <article className="card relative h-full">
                <span className="absolute right-5 top-5 font-display text-4xl font-extrabold text-white/[0.06]">{s.n}</span>
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-rose-500/12 text-rose-400">
                  <s.icon size={20} />
                </span>
                <h3 className="font-display text-lg font-bold uppercase leading-snug text-plum-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-plum-500">{s.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* the real owner work photo — the single genuine photo on the Google listing */}
        <Reveal delay={0.12}>
          <div className="mt-8">
            <div className="mb-3 flex items-center justify-between">
              <p className="eyebrow">Real work · not stock</p>
              <SourceTag>Ryan’s photo · Google listing</SourceTag>
            </div>
            <div className="grid gap-3 lg:grid-cols-5">
              {WORK_PHOTOS.map((p) => (
                <figure key={p.src} className="group relative overflow-hidden rounded-2xl border border-white/10 shadow-lift lg:col-span-3">
                  <img
                    src={p.src}
                    alt={p.caption}
                    loading="lazy"
                    className="h-[260px] w-full object-cover transition duration-500 group-hover:scale-[1.03] sm:h-[320px]"
                  />
                  <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-shell-100 via-shell-100/10 to-transparent" />
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-1.5 px-3 py-2.5 text-[0.7rem] leading-tight text-plum-400">
                    <MapPin size={12} className="shrink-0 text-rose-400" /> {p.caption}
                  </figcaption>
                </figure>
              ))}
              <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-5 lg:col-span-2">
                <p className="eyebrow mb-2">Why only one photo?</p>
                <p className="text-sm leading-relaxed text-plum-500">
                  Because it’s the only one Ryan has posted on Google — and we’d rather show one <span className="text-plum-800">real</span> job than pad the page with stock images of someone else’s garage. What you see is what he did: disc, hub and caliper, on a customer’s driveway.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-champagne-400/40 bg-champagne-400/[0.05] p-6 sm:flex-row">
            <p className="text-sm leading-relaxed text-plum-700">
              <span className="font-semibold text-plum-900">Broken down or something not right?</span> Send us your reg and
              what the car’s doing — we’ll tell you straight if it’s us, and when we can be there.
            </p>
            <a href={whatsappFor()} target="_blank" rel="noreferrer noopener" className="btn-gold shrink-0 !px-6 !py-3 text-sm">
              Message us now
            </a>
          </div>
        </Reveal>
      </Section>
    </div>
  )
}
