/**
 * On-site booking + reminder store + lead ledger.
 *
 * Everything stays on THIS site — no external booking platform. A visitor picks
 * a real service, enters their vehicle reg and where the car is, picks a
 * preferred day and time-window (this business is 24/7, so windows include
 * overnight — nothing is faked, every day is offered), and their details; that
 * becomes a call-out REQUEST Ryan confirms. It's stored locally (so the owner
 * view can show it) and delivered on WhatsApp, pre-filled.
 *
 * The headline feature — the MOT / service reminder — writes a `Reminder` here
 * too: the customer's reg and due date, opted in, delivered as a nudge.
 *
 *   • `draft`      — the in-progress call-out request
 *   • `confirm()`  — turns a complete draft into a stored Booking
 *   • `reminders`  — MOT / service reminders customers have opted into
 *   • `leads`      — every question Rev answers, for the owner view
 *
 * It all lives in the browser, so the whole thing runs with no server.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { BIZ, HOURS, findService, type Service } from './salon'

const LS_BOOKINGS = 'reachly-ryan-bookings-v1'
const LS_REMINDERS = 'reachly-ryan-reminders-v1'
const LS_LEADS = 'reachly-ryan-leads-v1'

export type Booking = {
  ref: string
  serviceId: string
  serviceName: string
  reg: string
  location: string
  date: string // yyyy-mm-dd (preferred)
  window: string // preferred time window
  name: string
  phone: string
  notes?: string
  createdAt: number
  source: 'website' | 'ai-concierge'
}

export type Reminder = {
  id: string
  reg: string
  kind: 'MOT' | 'Service'
  due: string // yyyy-mm-dd
  name: string
  phone: string
  createdAt: number
}

export type Lead = {
  id: string
  question: string
  intent: 'price' | 'booking' | 'hours' | 'location' | 'handoff' | 'other'
  createdAt: number
  handled: boolean
}

/* ------------------------------------------------------------------ dates */

export const iso = (d: Date) => {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

export const parseIso = (s: string) => {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export const prettyDate = (s: string) =>
  parseIso(s).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })

export const prettyDateLong = (s: string) =>
  parseIso(s).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })

/**
 * Next `count` OPEN days starting today. The business is closed on Sundays, so
 * Sundays are skipped — the booking day picker never offers a day we're shut.
 */
const CLOSED_DAYS = new Set(HOURS.filter((h) => h.closed).map((h) => h.day))
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
export const openDays = (count: number, from = new Date()) => {
  const out: string[] = []
  const cur = new Date(from.getFullYear(), from.getMonth(), from.getDate())
  let guard = 0
  while (out.length < count && guard < count + 14) {
    if (!CLOSED_DAYS.has(DAY_NAMES[cur.getDay()])) out.push(iso(cur))
    cur.setDate(cur.getDate() + 1)
    guard++
  }
  return out
}

/**
 * Preferred time windows. This business is genuinely 24/7, so the windows include
 * overnight — these are honest windows the customer would *like*, and Ryan
 * confirms the actual time. No faked "3 slots free" grid.
 */
export const TIME_WINDOWS = [
  'As soon as possible',
  'Morning (6am–12)',
  'Afternoon (12–5pm)',
  'Evening (5–9pm)',
  'Overnight (9pm–6am)',
] as const

export const makeRef = () => 'RMR-' + Math.random().toString(36).slice(2, 7).toUpperCase()

/** Tidy a UK reg to upper-case, single-spaced. */
export const cleanReg = (s: string) =>
  s
    .toUpperCase()
    .replace(/[^A-Z0-9 ]/g, '')
    .replace(/\s+/g, ' ')
    .trim()

/* ----------------------------------------------------------- whatsapp msgs */

/** A generic WhatsApp / call deep-link (no specific booking yet). */
export const whatsappFor = (service?: Service) => {
  if (!BIZ.whatsapp) return `tel:${BIZ.phone}`
  const what = service ? ` I need help with: ${service.name}.` : ' I need a mobile mechanic / recovery.'
  const msg = encodeURIComponent(`Hi Ryan — I found ${BIZ.fullName} online.${what} My reg is __ and I'm in __ (postcode). What it's doing: `)
  return `https://wa.me/${BIZ.whatsapp}?text=${msg}`
}

/** The full call-out request, pre-filled — this is what actually reaches the mechanic. */
export const bookingWhatsApp = (b: Booking) => {
  const lines = [
    `Hi Ryan — I'd like to book a call-out with ${BIZ.fullName} 🔧`,
    ``,
    `Job: ${b.serviceName}`,
    `Reg: ${b.reg}`,
    `Where: ${b.location}`,
    `Preferred: ${prettyDateLong(b.date)} · ${b.window}`,
    `Name: ${b.name}`,
    `Number: ${b.phone}`,
    b.notes ? `Details: ${b.notes}` : ``,
    `Ref: ${b.ref}`,
  ].filter(Boolean)
  if (!BIZ.whatsapp) return `tel:${BIZ.phone}`
  return `https://wa.me/${BIZ.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`
}

/** A reminder opt-in, pre-filled so the nudge actually lands somewhere. */
export const reminderWhatsApp = (r: Reminder) => {
  const lines = [
    `Hi Ryan (${BIZ.fullName}) — please remind me before my ${r.kind} is due ⏰`,
    ``,
    `Reg: ${r.reg}`,
    `${r.kind} due: ${prettyDateLong(r.due)}`,
    `Name: ${r.name}`,
    `Number: ${r.phone}`,
    ``,
    `And I'd like a pre-${r.kind === 'MOT' ? 'MOT check' : 'service'} booked in before then, please.`,
  ]
  if (!BIZ.whatsapp) return `tel:${BIZ.phone}`
  return `https://wa.me/${BIZ.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`
}

/* ------------------------------------------------------------------ store */

type Draft = {
  serviceId?: string
  reg: string
  location: string
  date?: string
  window?: string
  name: string
  phone: string
  notes: string
}

const emptyDraft: Draft = { reg: '', location: '', name: '', phone: '', notes: '' }

type Ctx = {
  draft: Draft
  setDraft: (patch: Partial<Draft>) => void
  resetDraft: () => void
  service: Service | undefined
  bookings: Booking[]
  confirm: (source?: Booking['source']) => Booking | null
  reminders: Reminder[]
  addReminder: (r: Omit<Reminder, 'id' | 'createdAt'>) => Reminder
  leads: Lead[]
  addLead: (l: Pick<Lead, 'question' | 'intent'>) => void
  markLead: (id: string) => void
}

const BookingCtx = createContext<Ctx | null>(null)

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [draft, setDraftState] = useState<Draft>(emptyDraft)
  const [bookings, setBookings] = useState<Booking[]>(() => load<Booking[]>(LS_BOOKINGS, []))
  const [reminders, setReminders] = useState<Reminder[]>(() => load<Reminder[]>(LS_REMINDERS, []))
  const [leads, setLeads] = useState<Lead[]>(() => load<Lead[]>(LS_LEADS, []))

  useEffect(() => void localStorage.setItem(LS_BOOKINGS, JSON.stringify(bookings)), [bookings])
  useEffect(() => void localStorage.setItem(LS_REMINDERS, JSON.stringify(reminders)), [reminders])
  useEffect(() => void localStorage.setItem(LS_LEADS, JSON.stringify(leads)), [leads])

  const setDraft = useCallback((patch: Partial<Draft>) => setDraftState((d) => ({ ...d, ...patch })), [])
  const resetDraft = useCallback(() => setDraftState(emptyDraft), [])

  const service = useMemo(() => findService(draft.serviceId ?? ''), [draft.serviceId])

  const confirm = useCallback(
    (source: Booking['source'] = 'website') => {
      if (!service || !draft.date || !draft.window || !draft.name.trim() || !draft.phone.trim() || !draft.reg.trim() || !draft.location.trim())
        return null
      const b: Booking = {
        ref: makeRef(),
        serviceId: service.id,
        serviceName: service.name,
        reg: cleanReg(draft.reg),
        location: draft.location.trim(),
        date: draft.date,
        window: draft.window,
        name: draft.name.trim(),
        phone: draft.phone.trim(),
        notes: draft.notes.trim() || undefined,
        createdAt: Date.now(),
        source,
      }
      setBookings((prev) => [b, ...prev])
      return b
    },
    [draft, service],
  )

  const addReminder = useCallback((r: Omit<Reminder, 'id' | 'createdAt'>) => {
    const full: Reminder = { ...r, reg: cleanReg(r.reg), id: Math.random().toString(36).slice(2), createdAt: Date.now() }
    setReminders((prev) => [full, ...prev].slice(0, 60))
    return full
  }, [])

  const addLead = useCallback((l: Pick<Lead, 'question' | 'intent'>) => {
    setLeads((prev) => {
      if (prev[0]?.question === l.question) return prev
      return [{ ...l, id: Math.random().toString(36).slice(2), createdAt: Date.now(), handled: false }, ...prev].slice(0, 60)
    })
  }, [])

  const markLead = useCallback(
    (id: string) => setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, handled: true } : l))),
    [],
  )

  const value: Ctx = { draft, setDraft, resetDraft, service, bookings, confirm, reminders, addReminder, leads, addLead, markLead }
  return <BookingCtx.Provider value={value}>{children}</BookingCtx.Provider>
}

export function useBooking() {
  const ctx = useContext(BookingCtx)
  if (!ctx) throw new Error('useBooking must be used inside <BookingProvider>')
  return ctx
}
