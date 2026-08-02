import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarCheck, MessageCircle, Send, X, Zap } from 'lucide-react'
import { BIZ } from '../lib/salon'
import { aiIsLive, askRev, detectIntent, isChip, type Msg } from '../lib/ai'
import { useBooking, whatsappFor } from '../lib/booking'

/** Rev's mark — the amber recovery beacon from the logo, on its own (dark on amber). */
function RevMark({ size = 26 }: { size?: number }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden>
      <polygon points="22,25 13,20.5 13,29.5" fill="#141418" opacity="0.7" />
      <polygon points="42,25 51,20.5 51,29.5" fill="#141418" opacity="0.7" />
      <path d="M24 40 L24 31 A8 8 0 0 1 40 31 L40 40 Z" fill="#141418" />
      <path d="M28 39 L28 31 A4 4 0 0 1 33 30" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="20" y="40" width="24" height="5" rx="2" fill="#141418" />
    </svg>
  )
}

function Typing() {
  return (
    <div className="flex gap-1 px-1 py-2">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-rose-400"
          animate={{ opacity: [0.25, 1, 0.25], y: [0, -3, 0] }}
          transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.16 }}
        />
      ))}
    </div>
  )
}

const OPENING_CHIPS = ['I’ve broken down', 'Do you do recovery?', 'My car won’t start', 'How much to come out?']

export default function Concierge() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [nudged, setNudged] = useState(false)
  const [pendingService, setPendingService] = useState<string | undefined>()
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const { setDraft, addLead } = useBooking()

  const greeting: Msg = useMemo(
    () => ({
      role: 'assistant',
      text: `Hi 👋 I’m Rev, the front desk for ${BIZ.fullName}. We’re a mobile mechanic AND a 24-hour recovery service — we come to you across Droylsden and East Manchester, any hour. Tell me what the car’s doing and I’ll tell you if it’s us, then get Ryan on it. I never make up a price — that’s always confirmed once he’s seen the car.`,
    }),
    [],
  )

  const [msgs, setMsgs] = useState<Msg[]>([greeting])
  const [chips, setChips] = useState<string[]>(OPENING_CHIPS)

  useEffect(() => {
    const onOpen = () => setOpen(true)
    window.addEventListener('rev:open', onOpen)
    return () => window.removeEventListener('rev:open', onOpen)
  }, [])

  useEffect(() => {
    const show = setTimeout(() => setNudged(true), 9000)
    const hide = setTimeout(() => setNudged(false), 19_000)
    return () => {
      clearTimeout(show)
      clearTimeout(hide)
    }
  }, [])

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 260)
  }, [open])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [msgs, busy])

  const send = useCallback(
    async (raw?: string) => {
      const text = (raw ?? input).trim()
      if (!text || busy) return

      if (isChip('maps', text)) {
        window.open(BIZ.mapsLink, '_blank', 'noopener')
        return
      }
      if (isChip('whatsapp', text)) {
        window.open(whatsappFor(), '_blank', 'noopener')
        return
      }
      if (isChip('book', text)) {
        if (pendingService) setDraft({ serviceId: pendingService })
        setOpen(false)
        navigate('/book')
        return
      }
      if (isChip('services', text)) {
        setOpen(false)
        navigate('/')
        return
      }
      if (isChip('reminder', text)) {
        setOpen(false)
        navigate('/?s=reminder')
        return
      }

      const history = msgs.filter((m) => m !== greeting)
      setMsgs((m) => [...m, { role: 'user', text }])
      setInput('')
      setChips([])
      setBusy(true)

      addLead({ question: text, intent: detectIntent(text) })

      const reply = await askRev(text, history)
      setMsgs((m) => [...m, { role: 'assistant', text: reply.text }])
      setChips(reply.chips ?? [])
      setPendingService(reply.serviceId)
      setBusy(false)
    },
    [input, busy, msgs, greeting, addLead, navigate, pendingService, setDraft],
  )

  const jumpToBooking = () => {
    if (pendingService) setDraft({ serviceId: pendingService })
    setOpen(false)
    navigate('/book')
  }

  return (
    <>
      {/* launcher */}
      <div className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-5 z-40 flex flex-col items-end gap-3">
        <AnimatePresence>
          {nudged && !open && (
            <motion.button
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={() => setOpen(true)}
              className="max-w-[15.5rem] rounded-2xl rounded-br-md border border-white/10 bg-shell-200/95 px-4 py-3 text-left text-xs leading-relaxed text-plum-700 shadow-petal backdrop-blur-xl"
            >
              Car playing up? I answer instantly — and I’ll tell you straight if it’s a job for us. 🔧
            </motion.button>
          )}
        </AnimatePresence>

        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.9, type: 'spring', stiffness: 240, damping: 18 }}
          onClick={() => setOpen((v) => !v)}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 via-rose-500 to-rose-600 shadow-petal transition hover:brightness-110 active:scale-95"
          aria-label={open ? 'Close chat' : 'Chat with Rev, the AI front desk'}
        >
          {!open && <span className="absolute inset-0 animate-pulseRing rounded-full bg-rose-500/50" />}
          <span className="relative">{open ? <X size={22} className="text-shell-50" /> : <RevMark size={30} />}</span>
        </motion.button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3 bottom-24 z-40 flex max-h-[76vh] flex-col overflow-hidden rounded-2xl border border-white/10 bg-shell-200/95 shadow-petal backdrop-blur-2xl sm:inset-x-auto sm:right-5 sm:w-[26.5rem]"
            role="dialog"
            aria-label="Chat with Rev"
          >
            <header className="flex items-center gap-3 border-b border-white/8 bg-gradient-to-r from-rose-500/20 to-shell-300/40 px-4 py-3.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-rose-600">
                <RevMark size={26} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-base font-bold uppercase text-plum-900">Rev · {BIZ.short}</p>
                <p className="flex items-center gap-1.5 text-[0.68rem] text-plum-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {aiIsLive() ? 'Live AI — replies in seconds' : `Answers instantly · 24/7`}
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-plum-500 transition hover:bg-white/10 hover:text-plum-900"
                aria-label="Close chat"
              >
                <X size={17} />
              </button>
            </header>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-shell-100/60 px-4 py-4">
              {msgs.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      m.role === 'user'
                        ? 'rounded-br-md bg-gradient-to-br from-rose-500 to-rose-600 font-semibold text-shell-50'
                        : 'rounded-bl-md border border-white/8 bg-shell-300 text-plum-700'
                    }`}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}
              {busy && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-md border border-white/8 bg-shell-300">
                    <Typing />
                  </div>
                </div>
              )}

              {pendingService && !busy && (
                <motion.button initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} onClick={jumpToBooking} className="btn-ink w-full !py-2.5 text-xs">
                  <CalendarCheck size={15} /> Book this call-out
                </motion.button>
              )}
            </div>

            {chips.length > 0 && !busy && (
              <div className="flex flex-wrap gap-2 border-t border-white/8 bg-shell-200 px-4 pb-2 pt-3">
                {chips.map((c) => (
                  <button
                    key={c}
                    onClick={() => send(c)}
                    className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-[0.72rem] font-semibold text-rose-400 transition hover:bg-rose-500 hover:text-shell-50"
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault()
                void send()
              }}
              className="flex items-center gap-2 border-t border-white/8 bg-shell-200 p-3"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about a fault, coming out, anything…"
                className="field !rounded-full !py-2.5"
                aria-label="Your message"
              />
              <button
                type="submit"
                disabled={!input.trim() || busy}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-rose-600 text-shell-50 transition disabled:opacity-35"
                aria-label="Send"
              >
                <Send size={16} />
              </button>
            </form>

            <p className="flex items-center justify-center gap-1.5 border-t border-white/8 bg-shell-200 py-2 text-center text-[0.62rem] text-plum-400">
              <Zap size={10} /> AI front desk · Ryan takes over anything I shouldn&rsquo;t answer
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Screen-reader affordance so the concierge isn't mouse-only. */}
      <button onClick={() => setOpen(true)} className="sr-only">
        <MessageCircle /> Open the Rev AI assistant
      </button>
    </>
  )
}
