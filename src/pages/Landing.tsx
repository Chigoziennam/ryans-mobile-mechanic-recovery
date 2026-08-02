import { useEffect, useRef } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Clock, MapPin, Phone, Star, Truck } from 'lucide-react'
import Hero from '../components/Hero'
import Services from '../components/Services'
import HowItWorks from '../components/HowItWorks'
import MotReminder from '../components/MotReminder'
import Quiz from '../components/Quiz'
import Reviews from '../components/Reviews'
import FaqWall from '../components/FaqWall'
import FindUs from '../components/FindUs'
import { Reveal } from '../components/ui'
import { BIZ } from '../lib/salon'

const PROMISES = [
  { icon: Star, t: '5.0★ from 10 reviews', d: 'On Google — every single review is five stars.' },
  { icon: Clock, t: 'Open 24 hours', d: 'Day or night, 7 days a week — a 3am breakdown is no problem.' },
  { icon: MapPin, t: 'We come to you', d: 'Home, work or roadside, across East Manchester. No drop-off.' },
  { icon: Truck, t: 'Mechanic + recovery', d: 'Fixed on-site, or recovered home — priced after we see it.' },
]

/** The menu that gates the content — nothing is spread out until it's chosen. */
const TABS: { id: string; label: string; node: React.ReactNode }[] = [
  { id: 'services', label: 'What we do', node: <Services /> },
  { id: 'how', label: 'How it works', node: <HowItWorks /> },
  { id: 'reminder', label: 'MOT reminder', node: <MotReminder /> },
  { id: 'quiz', label: 'Diagnose it', node: <Quiz /> },
  { id: 'reviews', label: 'Reviews', node: <Reviews /> },
  { id: 'faq', label: 'FAQ', node: <FaqWall /> },
  { id: 'find-us', label: 'Coverage', node: <FindUs /> },
]

export default function Landing() {
  const [params] = useSearchParams()
  const { search } = useLocation()
  const panelRef = useRef<HTMLDivElement>(null)
  // Remember the last search we acted on. Comparing the actual value (rather than
  // a boolean "have we mounted" flag) makes this correct under React 18 StrictMode,
  // whose double-invoked effects would otherwise fire the scroll on first load and
  // push the hero out of view.
  const lastSearch = useRef<string | null>(null)

  const requested = params.get('s')
  const active = TABS.find((t) => t.id === requested)?.id ?? 'services'

  // Scroll the chosen section into view when it changes via the menu — but never
  // on first load (so the hero shows first).
  useEffect(() => {
    if (lastSearch.current === null) {
      lastSearch.current = search
      return
    }
    if (lastSearch.current === search) return
    lastSearch.current = search
    if (panelRef.current) {
      const y = panelRef.current.getBoundingClientRect().top + window.scrollY - 66
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }, [search])

  const activeTab = TABS.find((t) => t.id === active)!

  return (
    <>
      <Hero />

      <div className="border-y border-white/8 bg-white/[0.02]">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {PROMISES.map((p, i) => (
            <Reveal key={p.t} delay={i * 0.06}>
              <div className="flex gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/12 text-rose-400">
                  <p.icon size={18} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-plum-900">{p.t}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-plum-500">{p.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* the section menu — sticky under the nav */}
      <div ref={panelRef} className="sticky top-[73px] z-20 border-b border-white/8 bg-shell-100/90 backdrop-blur-xl">
        <div className="no-bar mx-auto flex max-w-6xl gap-1.5 overflow-x-auto px-5 py-3 sm:px-8">
          {TABS.map((t) => (
            <Link
              key={t.id}
              to={t.id === 'services' ? '/' : `/?s=${t.id}`}
              className={`shrink-0 rounded-lg px-4 py-2 text-sm font-semibold transition ${
                active === t.id ? 'bg-rose-500 font-bold text-shell-50 shadow-petal' : 'border border-white/10 bg-white/[0.03] text-plum-600 hover:border-rose-500/50 hover:text-plum-900'
              }`}
            >
              {t.label}
            </Link>
          ))}
        </div>
      </div>

      {/* only the chosen section renders */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {activeTab.node}
        </motion.div>
      </AnimatePresence>

      {/* closing CTA */}
      <section className="relative overflow-hidden border-t border-white/8 py-24">
        <div aria-hidden className="blueprint pointer-events-none absolute inset-0 opacity-40" />
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500/12 blur-[130px]"
        />
        <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
          <Reveal>
            <h2 className="h-display text-3xl text-balance sm:text-5xl">
              Something wrong with the car? <span className="gilt">We’ll come to it.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-plum-600">
              Across Droylsden and East Manchester, 24 hours a day. Tell us your reg and what it’s doing — we’ll tell you
              if it’s us, confirm the price up front, and come to you.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/book" className="btn-primary !px-8 !py-4 text-base">
                Book a call-out
              </Link>
              <a href={`tel:${BIZ.phone}`} className="btn-ghost !px-8 !py-4 text-base">
                <Phone size={17} className="text-rose-400" /> {BIZ.phonePretty}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
