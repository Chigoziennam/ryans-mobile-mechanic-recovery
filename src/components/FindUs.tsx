import { Clock, ExternalLink, MapPin, MessageCircle, Phone, Quote, Truck } from 'lucide-react'
import { BIZ, HOURS, OPEN_24H, REVIEWS, openStatus } from '../lib/salon'
import { whatsappFor } from '../lib/booking'
import { Reveal, Section, SourceTag } from './ui'

export default function FindUs() {
  const status = openStatus()
  const feature = REVIEWS[0] // Lisa — a real, named 5★ Google review
  return (
    <Section
      id="find-us"
      eyebrow="Coverage"
      title="We come to you across East Manchester"
      lead="There’s no forecourt to visit — we’re mobile. Based in Droylsden (M43) and covering East Manchester and Tameside — Droylsden, Audenshaw, Openshaw, Clayton, Failsworth, Newton Heath, Gorton, Denton and Ashton-under-Lyne — we bring the workshop to your home, work or the roadside, day or night. Not sure we reach you? Tell us your postcode."
    >
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="order-2 space-y-5 lg:order-1">
          <Reveal delay={0.05}>
            <div className="overflow-hidden rounded-2xl border border-white/10 shadow-lift">
              <iframe
                title={`Base area for ${BIZ.fullName}`}
                src={`https://www.google.com/maps?q=${BIZ.mapQuery}&z=13&output=embed`}
                className="h-[300px] w-full border-0 sm:h-[360px] [filter:invert(0.9)_hue-rotate(180deg)]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex gap-4 rounded-2xl border border-white/8 bg-white/[0.03] p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/12 text-rose-400">
                <Truck size={18} />
              </span>
              <div>
                <p className="font-semibold text-plum-900">Mobile, not a garage</p>
                <p className="mt-1 text-sm leading-relaxed text-plum-500">
                  The pin marks our base area in Droylsden (M43) — but you never come to us. Book a call-out and we come to
                  wherever the car is, across East Manchester, any hour.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="order-1 space-y-4 lg:order-2">
          <Reveal>
            <div className="glass rounded-2xl p-6">
              <p className="eyebrow mb-2">Reach us</p>
              <p className="font-display text-3xl font-extrabold uppercase leading-snug text-plum-900">{BIZ.phonePretty}</p>
              <p className="mt-1 text-sm text-plum-500">Call or WhatsApp Ryan any time — 24/7.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a href={`tel:${BIZ.phone}`} className="btn-primary !px-5 !py-2.5 text-xs">
                  <Phone size={13} /> Call now
                </a>
                <a href={whatsappFor()} target="_blank" rel="noreferrer noopener" className="btn-ghost !px-5 !py-2.5 text-xs">
                  <MessageCircle size={13} /> WhatsApp
                </a>
                <a href={BIZ.mapsLink} target="_blank" rel="noreferrer noopener" className="btn-ghost !px-5 !py-2.5 text-xs">
                  <MapPin size={13} /> Google profile <ExternalLink size={11} />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="glass rounded-2xl p-6">
              <p className="eyebrow mb-3 flex items-center gap-2">
                <Clock size={13} /> Opening hours
              </p>
              <div className={`mb-3 flex items-center justify-between rounded-xl border px-4 py-3 ${status.open ? 'border-emerald-500/30 bg-emerald-500/[0.06]' : 'border-champagne-400/30 bg-champagne-400/[0.06]'}`}>
                <span className={`font-display text-xl font-extrabold uppercase ${status.open ? 'text-emerald-400' : 'text-champagne-300'}`}>
                  {status.open ? 'Open now' : 'Closed now'}
                </span>
                <span className="font-mono text-[0.66rem] font-bold uppercase tracking-widest text-plum-500">
                  24/7 · day or night
                </span>
              </div>
              <ul className="space-y-1.5">
                {HOURS.map((h) => (
                  <li key={h.day} className="flex items-center justify-between text-sm">
                    <span className="text-plum-500">{h.day}</span>
                    <span className="font-mono text-[0.72rem] font-bold text-plum-800">
                      {OPEN_24H ? 'Open 24 hours' : `${h.open}–${h.close}`}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-plum-400">
                Straight from the Google listing. Tap “Book a call-out” any time and we’ll confirm when we can be with you.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <figure className="rounded-2xl border border-rose-500/30 bg-rose-500/[0.05] p-6">
              <Quote size={18} className="mb-3 text-rose-400" />
              <blockquote className="text-[1.05rem] leading-snug text-plum-800">&ldquo;{feature.text}&rdquo;</blockquote>
              <figcaption className="mt-4 flex items-center gap-2.5 border-t border-white/8 pt-3.5 text-sm text-plum-600">
                {feature.avatar && (
                  <img src={feature.avatar} alt={feature.name} loading="lazy" className="h-8 w-8 rounded-full object-cover ring-2 ring-white/10" />
                )}
                <span className="font-semibold text-plum-700">{feature.name}</span>
                <SourceTag className="ml-auto">Google review</SourceTag>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
