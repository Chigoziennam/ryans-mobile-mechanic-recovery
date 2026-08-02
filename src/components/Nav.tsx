import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, Sparkles, X } from 'lucide-react'
import { BIZ } from '../lib/salon'
import { Logo, NavLockup } from './ui'

const LINKS = [
  { label: 'What we do', id: 'services' },
  { label: 'How it works', id: 'how' },
  { label: 'MOT reminder', id: 'reminder' },
  { label: 'Diagnose it', id: 'quiz' },
  { label: 'Reviews', id: 'reviews' },
  { label: 'FAQ', id: 'faq' },
  { label: 'Coverage', id: 'find-us' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    navigate(id === 'services' ? '/' : `/?s=${id}`)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled ? 'border-b border-white/8 bg-shell-100/85 backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex h-[74px] max-w-6xl items-center gap-3 px-5 sm:px-8">
          <Link to="/" className="flex items-center gap-2.5" aria-label={`${BIZ.fullName} — home`}>
            <Logo size={44} />
            <NavLockup />
          </Link>

          <div className="ml-auto hidden items-center gap-0.5 xl:flex">
            {LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-plum-600 transition hover:bg-white/[0.06] hover:text-plum-900"
              >
                {l.label}
              </button>
            ))}
          </div>

          <a
            href={`tel:${BIZ.phone}`}
            className="ml-auto flex h-10 items-center gap-2 rounded-lg border border-white/12 bg-white/[0.04] px-3 text-plum-700 transition hover:border-rose-500 hover:text-rose-400 xl:ml-2"
            aria-label={`Call ${BIZ.ownerName} on ${BIZ.phonePretty}`}
          >
            <Phone size={15} />
            <span className="hidden font-mono text-xs font-bold tracking-wide sm:block">{BIZ.phonePretty}</span>
          </a>

          <Link to="/book" className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
            Book a call-out
          </Link>

          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-plum-700 xl:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 bg-shell-100/97 backdrop-blur-xl xl:hidden"
          >
            <div className="flex h-full flex-col justify-center gap-1 overflow-y-auto px-8 py-24">
              {LINKS.map((l, i) => (
                <motion.button
                  key={l.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                  onClick={() => go(l.id)}
                  className="h-display border-b border-white/8 py-4 text-left text-2xl"
                >
                  {l.label}
                </motion.button>
              ))}
              <Link to="/book" className="btn-primary mt-8 w-full !py-3.5">
                Book a call-out
              </Link>
              <button
                onClick={() => {
                  setOpen(false)
                  window.dispatchEvent(new Event('rev:open'))
                }}
                className="btn-ghost mt-2 w-full !py-3.5"
              >
                <Sparkles size={16} className="text-rose-400" /> Ask Rev a question
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
