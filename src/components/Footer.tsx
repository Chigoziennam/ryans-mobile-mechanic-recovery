import { Link } from 'react-router-dom'
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react'
import { BIZ, RATINGS } from '../lib/salon'
import { whatsappFor } from '../lib/booking'
import { Logo, Wordmark } from './ui'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/8 bg-shell-50/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <Logo size={46} />
            <Wordmark className="text-lg leading-tight" />
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-plum-600">
            A 5-star, 24-hour mobile mechanic &amp; recovery service covering Droylsden (M43) and East Manchester —
            breakdown call-outs, recovery &amp; towing, diagnostics, brakes, batteries and general repair, done at your
            home, work or the roadside. No garage drop-off.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {RATINGS.map((r) => (
              <a
                key={r.source}
                href={r.url}
                target="_blank"
                rel="noreferrer noopener"
                className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-semibold text-plum-600 transition hover:border-rose-500"
              >
                {r.score.toFixed(1)}★ · {r.count} on {r.source}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="eyebrow mb-4">Contact</h3>
          <ul className="space-y-3 text-sm text-plum-600">
            <li className="flex gap-3">
              <Phone size={16} className="shrink-0 text-rose-400" />
              <a href={`tel:${BIZ.phone}`} className="hover:text-plum-900">
                {BIZ.phonePretty}
              </a>
            </li>
            <li className="flex gap-3">
              <MessageCircle size={16} className="mt-0.5 shrink-0 text-rose-400" />
              <a href={whatsappFor()} target="_blank" rel="noreferrer noopener" className="hover:text-plum-900">
                WhatsApp — fastest reply
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-rose-400" />
              <span>
                Mobile across East Manchester
                <br />
                Base: {BIZ.addressLine}, {BIZ.city} ({BIZ.postcode})
              </span>
            </li>
            <li className="flex gap-3">
              <Clock size={16} className="mt-0.5 shrink-0 text-rose-400" />
              <span>Open 24 hours · 7 days a week</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="eyebrow mb-4">Get going</h3>
          <ul className="space-y-2.5 text-sm text-plum-600">
            <li>
              <Link to="/" className="hover:text-plum-900">
                What we do
              </Link>
            </li>
            <li>
              <Link to="/?s=reminder" className="hover:text-plum-900">
                Free MOT reminder
              </Link>
            </li>
            <li>
              <Link to="/?s=quiz" className="hover:text-plum-900">
                Diagnose it in 3 taps
              </Link>
            </li>
            <li>
              <Link to="/?s=reviews" className="hover:text-plum-900">
                Reviews
              </Link>
            </li>
          </ul>
          <Link to="/book" className="btn-primary mt-6 w-full">
            Book a call-out
          </Link>
        </div>
      </div>

      <div className="border-t border-white/8 px-5 py-6 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 text-xs text-plum-400 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {BIZ.fullName}. All rights reserved.
          </span>
          <Link to="/owner" className="transition hover:text-rose-400">
            Owner view &rarr;
          </Link>
        </div>
      </div>
    </footer>
  )
}
