/**
 * "Rev" — the AI front desk for Ryan's Mobile Mechanic & Recovery.
 *
 * Two layers, in this order:
 *   1. an n8n webhook (VITE_N8N_AI_WEBHOOK) → a real LLM, IF one is ever wired
 *      up. Nothing is deployed for it today and nothing needs to be — the card
 *      on the page asks Ryan whether he wants it before a penny is spent.
 *   2. a local grounded brain over the client record.
 *
 * Layer 2 is the one that actually ships. It only ever repeats facts from
 * salon.ts, and — crucially for THIS client — it NEVER quotes a price, because
 * the business publishes none. Every price question is routed to Ryan with the
 * honest "he quotes once he's seen the car" answer.
 *
 * THREE BUCKETS, same as every REACHLY build:
 *   YES  → we do it (incl. recovery/towing) → describe honestly, route to a
 *          call-out / Ryan (no £)
 *   ASK  → maybe, but needs his say-so (timing belt, clutch, gearbox, tyres,
 *          air-con, remap) → routed, never promised
 *   NO   → we genuinely don't (bodywork, glass, valeting, car sales, keys, alloys)
 *          → a clean no, pointed at the right specialist
 * Plus two specials that must not fall into the wrong bucket: the MOT (we do
 * pre-MOT checks, we don't issue certificates) and genuine EMERGENCIES (fire, no
 * brakes, a crash) which get a safety-first answer and the phone, not a chat.
 */
import {
  ASK_OWNER,
  BIZ,
  CATEGORIES,
  CLIENT_ID,
  FAQ,
  HOURS_SUMMARY,
  MOT_KEYS,
  NOT_OFFERED,
  SERVICES,
  type CategoryId,
  type Service,
} from './salon'

const WEBHOOK = (import.meta.env.VITE_N8N_AI_WEBHOOK as string | undefined)?.trim()
const TIMEOUT_MS = 25_000

export type Msg = { role: 'user' | 'assistant'; text: string }

export type Intent = 'price' | 'booking' | 'hours' | 'location' | 'handoff' | 'other'

export type AiReply = {
  text: string
  intent: Intent
  /** When Rev has pinned down a service, the UI offers a one-tap booking jump. */
  serviceId?: string
  /** Quick-reply chips to keep the conversation moving. */
  chips?: string[]
  /** True when it came from a live LLM rather than the local brain. */
  live: boolean
}

/* -------------------------------------------------------------- matching */

/** Lowercase, strip accents, strip punctuation, squash whitespace. */
const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    // strip apostrophes to NOTHING so "won't" → "wont", "can't" → "cant" — a
    // straight/curly-apostrophe mismatch used to drop "won't start" on the floor.
    .replace(/['’`]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

/**
 * Whole-word match with a tolerated plural / -ing / -ed suffix. Naive `includes`
 * is a trap that has bitten this codebase before ("press" in "express"), so every
 * phrase is matched on word boundaries.
 */
const wordHit = (haystack: string, phrase: string) =>
  new RegExp(`(^|\\s)${phrase.replace(/\s+/g, '\\s+')}(s|es|ing|ed)?($|\\s)`).test(haystack)

const anyWord = (haystack: string, phrases: string[]) => phrases.some((p) => wordHit(haystack, p))
const has = (t: string, ...words: string[]) => anyWord(t, words)

/* --------------------------------------------------------------- aliases */

/** What customers actually type, mapped onto real service ids. */
const SERVICE_ALIASES: Record<string, string[]> = {
  'breakdown-recovery': ['recovery', 'recover', 'recovered', 'tow', 'towing', 'towed', 'flatbed', 'trailer', 'move my car', 'transport my car', 'pick up my car', 'collect my car', 'cant be driven', 'undriveable'],
  'jump-start': ['jump start', 'jump', 'jump lead', 'bump start', 'flat battery', 'dead battery', 'boost'],
  'stranded-recovery': ['stranded', 'stuck', 'broke down away', 'miles from home', 'side of the motorway', 'side of the road', 'at the airport'],
  'transport-move': ['transport', 'move a non runner', 'non runner', 'project car', 'move it between'],
  'breakdown-callout': ['breakdown', 'broke down', 'broken down', 'roadside', 'conked out', 'cut out', 'wont move', 'come and fix'],
  'wont-start': ['wont start', 'will not start', 'no start', 'not starting', 'wont turn over', 'no crank', 'wont crank'],
  'home-callout': ['come to my house', 'come to my home', 'come to me', 'at home', 'my driveway', 'mobile mechanic', 'call out', 'callout', 'come out'],
  'warning-light': ['warning light', 'engine light', 'check engine', 'dash light', 'dashboard light', 'fault lights', 'management light', 'orange light', 'yellow light', 'engine management'],
  'fault-finding': ['strange noise', 'weird noise', 'odd noise', 'something wrong', 'not sure whats wrong', 'cant work out', 'general fault', 'electrical fault', 'electric fault', 'electrical problem', 'electric problem'],
  'pre-purchase': ['pre purchase', 'prepurchase', 'before i buy', 'buying a car check', 'inspection before buying', 'check a car before'],
  'pre-mot-check': ['pre mot', 'premot', 'pre-mot', 'mot check', 'check before mot', 'will it pass', 'mot ready'],
  'brake-pads': ['brake pad', 'brake pads', 'pads', 'squealing brakes', 'grinding brakes', 'grinding', 'squealing', 'brakes grinding', 'brakes squealing'],
  'brake-discs': ['brake disc', 'brake discs', 'discs', 'rotors', 'vibration braking', 'juddering brakes'],
  'brake-calipers': ['caliper', 'calipers', 'sticking brake', 'seized caliper', 'binding brake', 'brake sticking', 'pulling to one side'],
  'brake-fluid': ['brake fluid', 'spongy brakes', 'soft pedal', 'bleed brakes'],
  battery: ['battery', 'new battery', 'battery test', 'battery replacement'],
  alternator: ['alternator', 'charging fault', 'battery light', 'not charging', 'charging light'],
  'starter-motor': ['starter', 'starter motor', 'click but no start', 'clicking noise starting'],
  suspension: ['suspension', 'coil spring', 'coil springs', 'spring', 'springs', 'broken spring', 'wheel bearing', 'wheel bearings', 'bearing', 'humming noise', 'roaring noise', 'shock', 'shocks', 'shock absorber', 'bouncy ride', 'struts'],
  steering: ['steering', 'track rod', 'track rods', 'tie rod', 'play in steering', 'knocking on lock'],
  driveshaft: ['driveshaft', 'drive shaft', 'cv joint', 'cv boot', 'clicking on lock', 'clicking turning', 'vibration under power'],
  'exhaust-leaks': ['exhaust', 'blowing exhaust', 'auxiliary belt', 'aux belt', 'squealing belt', 'oil leak', 'coolant leak', 'leak'],
  'oil-service': ['oil change', 'oil and filter', 'interim service', 'oil service'],
  'full-service': ['full service', 'car service', 'service my car', 'annual service'],
  'spark-plugs': ['spark plug', 'spark plugs', 'plugs', 'coil pack', 'misfire', 'rough idle'],
}

/* --------------------------------------------------------- special cases */

/** Genuine danger — a safety-first answer, then the phone. Checked FIRST. */
const EMERGENCY = [
  'on fire', 'fire', 'flames', 'smoke', 'smoking', 'burning', 'no brakes', 'brakes failed', 'brakes have gone',
  'cant stop', 'wont stop', 'steering failed', 'steering has gone', 'wheel came off', 'wheel fell off',
  'crash', 'crashed', 'accident', 'collision', 'fuel leak', 'petrol leak', 'diesel leak', 'sparks',
]
/** Broken down / stranded — NOT scary, it's the core service. A positive answer. */
const BREAKDOWN = ['broke down', 'broken down', 'breakdown', 'stranded', 'stuck', 'wont start', 'will not start', 'no start', 'dead on the drive', 'flat battery', 'jump start']
const COMPLAINT = ['complain', 'complaint', 'refund', 'money back', 'unhappy', 'terrible', 'awful', 'rip off', 'ripped off', 'overcharged', 'ripoff', 'sue', 'legal', 'ombudsman']
const NEGOTIATION = ['discount', 'deal', 'cheaper', 'reduce', 'lower the price', 'best price', 'mates rates', 'haggle', 'negotiate', 'do it for', 'cash price', 'freebie']

/* -------------------------------------------------------- the three buckets */

export function motRelated(text: string) {
  const t = norm(text)
  return anyWord(t, MOT_KEYS)
}

/** Genuinely not offered. Checked before ask-owner and before service matching. */
export function notOffered(text: string) {
  const t = norm(text)
  return NOT_OFFERED.find((n) => anyWord(t, n.keys))
}

/** We might, but Ryan must say so. Checked after not-offered, before service match. */
export function askOwner(text: string) {
  const t = norm(text)
  return ASK_OWNER.find((n) => anyWord(t, n.keys))
}

export function matchService(text: string, ignoreAskOwner = false): Service | undefined {
  const t = norm(text)
  if (notOffered(t) || (!ignoreAskOwner && askOwner(t))) return undefined

  let best: { s: Service; score: number } | undefined
  for (const s of SERVICES) {
    let score = 0
    const n = norm(s.name)
    if (wordHit(t, n)) score = n.length * 3
    for (const alias of SERVICE_ALIASES[s.id] ?? []) {
      if (wordHit(t, alias)) score = Math.max(score, alias.length * 2)
    }
    if (score && (!best || score > best.score)) best = { s, score }
  }
  return best?.s
}

/** Words that name a whole category rather than one job. */
const CATEGORY_WORDS: Record<CategoryId, string[]> = {
  recovery: ['recovery', 'recover', 'tow', 'towing', 'towed', 'flatbed', 'transport', 'move my car', 'pick up my car'],
  callout: ['breakdown', 'roadside', 'call out', 'callout', 'come out', 'come to me', 'come to you'],
  diagnostics: ['diagnostic', 'diagnostics', 'warning light', 'engine light', 'fault', 'fault code', 'check engine'],
  brakes: ['brake', 'brakes', 'braking', 'caliper', 'calipers'],
  electrics: ['battery', 'alternator', 'starter', 'charging', 'wont start', 'electrical', 'electric', 'jump start'],
  repairs: ['suspension', 'spring', 'springs', 'bearing', 'shock', 'shocks', 'steering', 'driveshaft', 'cv joint', 'exhaust', 'general repair'],
  servicing: ['service', 'servicing', 'oil change', 'filter', 'maintenance', 'spark plug', 'plugs'],
}

export function matchCategory(text: string): CategoryId | undefined {
  const t = norm(text)
  if (notOffered(t) || askOwner(t)) return undefined
  for (const [id, words] of Object.entries(CATEGORY_WORDS) as [CategoryId, string[]][]) {
    if (anyWord(t, words)) return id
  }
  return undefined
}

/* ----------------------------------------------------------------- intent */

export function detectIntent(text: string): Intent {
  const t = norm(text)
  if (has(t, ...EMERGENCY, ...COMPLAINT, 'speak to someone', 'speak to a human', 'speak to a person', 'call me back'))
    return 'handoff'
  // Price beats booking: if someone mentions money at all, the honest "priced once
  // he's seen it" answer matters more than a generic booking nudge — even when they
  // also say "call out" (which is both a booking and a fee phrase).
  if (has(t, 'price', 'prices', 'cost', 'costs', 'how much', 'charge', 'quote', 'cheap', 'expensive', 'rate', 'rates', 'fee', 'call out fee'))
    return 'price'
  if (has(t, 'book', 'booking', 'appointment', 'call out', 'callout', 'come out', 'come to', 'when can you', 'today', 'tonight', 'tomorrow', 'asap', 'now', 'squeeze me', 'fit me in', 'available'))
    return 'booking'
  if (has(t, 'open', 'close', 'hours', 'what time', 'night', 'evening', 'shut', 'sunday', 'saturday', 'weekend', '24', 'middle of the night')) return 'hours'
  if (has(t, 'where', 'based', 'address', 'located', 'cover', 'how far', 'area', 'postcode', 'travel', 'droylsden', 'manchester'))
    return 'location'
  return 'other'
}

/* ------------------------------------------------------------ local brain */

const WA = BIZ.phonePretty
const HOURS_LINE = `We’re open ${HOURS_SUMMARY.toLowerCase()} — day or night, weekends included, so a 3am breakdown is no problem.`

/** Chips that are actions, not questions. */
export const CHIP = {
  whatsapp: 'Call or WhatsApp Ryan',
  book: 'Book a call-out',
  services: 'See what we do',
  maps: 'Open in Maps',
  reminder: 'Set an MOT reminder',
} as const

export const isChip = (k: keyof typeof CHIP, text: string) => CHIP[k] === text

/** How Rev describes a job — what it fixes and what's involved, NEVER a price. */
function describe(s: Service) {
  const involved = s.signals?.length ? ` What’s involved: ${s.signals.join(', ').toLowerCase()}.` : ''
  return `${s.name} — yes, that’s one for us.${involved} We price it once we’ve seen the car or heard exactly what it’s doing, because a fair quote depends on your make, model and what’s actually gone. Send your reg and the symptom on ${WA} or book a call-out and you’ll get a real price — never a made-up one.`
}

function localAnswer(message: string, history: Msg[]): AiReply {
  const t = norm(message)
  const intent = detectIntent(message)
  const svc = matchService(message) ?? (history.length ? matchService(history.map((h) => h.text).join(' ')) : undefined)

  const done = (text: string, extra: Partial<AiReply> = {}): AiReply => ({ text, intent, live: false, ...extra })

  const categoryAnswer = (id: CategoryId) => {
    const c = CATEGORIES.find((x) => x.id === id)!
    const list = SERVICES.filter((s) => s.cat === id)
    return done(
      `${c.label}: ${c.blurb} We cover ${list
        .slice(0, 4)
        .map((s) => s.name)
        .join(', ')}${list.length > 4 ? ' and more' : ''}. Tell me exactly what it’s doing and I’ll point you right — pricing is on the day, once we’ve seen it.`,
      { chips: [...list.slice(0, 3).map((s) => s.name), CHIP.book] },
    )
  }

  // Greeting
  if (has(t, 'hi', 'hello', 'hey', 'hiya', 'good morning', 'good afternoon', 'good evening', 'yo') && t.length < 26) {
    return done(
      `Hi 👋 I’m Rev, the front desk for ${BIZ.fullName}. We’re a mobile mechanic AND a 24-hour recovery service — we come to you across Droylsden and East Manchester, any hour. Tell me what the car’s doing and I’ll tell you if it’s us, then get Ryan on it. What’s up with it?`,
      { intent: 'other', chips: ['My car won’t start', 'I’ve broken down', 'Do you come to me?'] },
    )
  }

  // --- Specials & guards. Nothing below may be reached by these. ---

  // Genuine danger first.
  if (has(t, ...EMERGENCY)) {
    return done(
      `First things first — if you’re somewhere dangerous (a live carriageway, or there’s smoke or fuel), get clear of the car and call 999. Once you’re safe, ring Ryan on ${WA} and we’ll get to you as fast as we can — we’re 24/7, and this is exactly what we turn out for.`,
      { intent: 'handoff', chips: [CHIP.whatsapp] },
    )
  }

  if (has(t, ...COMPLAINT)) {
    return done(
      `That deserves a person, not me — Ryan handles anything like this himself. Call or WhatsApp on ${WA} and he’ll put it right.`,
      { intent: 'handoff', chips: [CHIP.whatsapp] },
    )
  }

  if (has(t, ...NEGOTIATION)) {
    return done(
      `Prices are set once Ryan’s seen the car, so I won’t promise a number I can’t stand behind. What I can tell you: reviewers specifically mention fair, reasonable pricing and no hidden costs, and the job price is agreed with you up front, before any work starts. Send your reg and what’s wrong to ${WA}.`,
      { intent: 'price', chips: [CHIP.whatsapp, CHIP.book] },
    )
  }

  // The MOT: we do pre-MOT checks, we don't issue certificates. Must not be a flat no.
  if (motRelated(message)) {
    return done(
      `We can’t issue an MOT certificate — that’s a test-centre job, with a ramp and DVSA kit. What we CAN do is a pre-MOT check at your place: we run through the common fails (lights, brakes, tyres, wipers, emissions) and fix anything that’d fail, so you sail through the actual test. There’s also a free MOT reminder on this page so you’re never caught out.`,
      { intent: 'other', serviceId: 'pre-mot-check', chips: [CHIP.reminder, CHIP.book, CHIP.whatsapp] },
    )
  }

  if (intent === 'handoff') {
    return done(`I’ll put this straight to Ryan rather than guess — call or WhatsApp on ${WA} and he’ll pick it up personally, any hour.`, {
      intent: 'handoff',
      chips: [CHIP.whatsapp],
    })
  }

  // --- Bucket 3 (NO): we genuinely don't do it. Say so, point them right. ---
  const off = notOffered(t)
  if (off) {
    return done(
      `Straight with you — we don’t do ${off.label}, so you’d be better with a specialist for that. What we DO do: 24/7 recovery and towing, mobile breakdown call-outs, diagnostics, brakes, batteries and starting, general repairs and servicing, all at your door. Anything there sound like your car?`,
      { intent: 'other', chips: [CHIP.services, CHIP.whatsapp] },
    )
  }

  // --- Bucket 2 (ASK): maybe, but his say-so. Never promise, never price. ---
  const ask = askOwner(t)
  if (ask) {
    const also = matchService(message, true)
    const tail = also ? ` On the other part of your question: ${describe(also)}` : ''
    return done(
      `Honest answer: ${ask.label} is one to run past Ryan directly — he’ll tell you whether he can do it mobile and what’s involved, rather than me guessing. Drop him a message on ${WA} with your reg.${tail}`,
      { intent: 'other', serviceId: also?.id, chips: also ? [CHIP.book, CHIP.whatsapp] : [CHIP.whatsapp, CHIP.services] },
    )
  }

  // --- Price: we publish none, so route honestly. Never a number. ---
  if (intent === 'price') {
    const svcTail = svc ? ` For the ${svc.name.toLowerCase()} specifically, that’s the same — a real quote once we’ve seen it.` : ''
    return done(
      `Honest answer: I don’t quote numbers I can’t stand behind. Every job is priced once we know the car and the fault — and reviewers specifically mention fair, reasonable pricing and no hidden costs. You agree the price before anything starts.${svcTail} Tell us your reg and the symptom on ${WA} and you’ll get a real price fast.`,
      { intent: 'price', serviceId: svc?.id, chips: [CHIP.whatsapp, CHIP.book] },
    )
  }

  // --- Bucket 1 (YES): a real service. Describe it, route to a call-out. ---
  if (svc && (intent === 'booking' || intent === 'other')) {
    const tail = intent === 'booking' ? ' Tap “Book a call-out”, pop in your reg and where you are, and it goes straight to Ryan.' : ''
    return done(describe(svc) + tail, {
      serviceId: svc.id,
      chips: [CHIP.book, CHIP.whatsapp, 'What else do you do?'],
    })
  }

  // Broken down / won't start — the core service, a positive answer.
  if (has(t, ...BREAKDOWN)) {
    return done(
      `That’s exactly what we’re for — a 24/7 mobile call-out. We come to you, work out whether it’s battery, starter, charging or fuel, and fix what we can on the spot. If it can’t be driven, we recover it. Where are you and what’s your reg? Book a call-out or ring Ryan on ${WA} and we’ll head over.`,
      { intent: 'booking', serviceId: 'wont-start', chips: [CHIP.book, CHIP.whatsapp] },
    )
  }

  if (has(t, 'what do you do', 'what services', 'what can you do', 'services', 'what else', 'everything you do', 'list of')) {
    return done(
      `We’re a full mobile mechanic and recovery service: ${CATEGORIES.map((c) => c.short.toLowerCase()).join(', ')} — all done at your home, work or the roadside, 24/7. What’s the car doing? I’ll point you to the right one.`,
      { intent: 'other', chips: ['I’ve broken down', 'Brakes are noisy', 'Won’t start', CHIP.book] },
    )
  }

  // Named a whole category rather than one job.
  const catId = matchCategory(message)
  if (catId && intent !== 'hours' && intent !== 'location') return categoryAnswer(catId)

  if (intent === 'booking') {
    return done(
      `Happy to get Ryan out to you — tap “Book a call-out”, tell us what’s wrong, your reg and where the car is, and pick a time that suits. We’re out 24 hours, any day. What’s it doing?`,
      { chips: ['Won’t start', 'Broken down', 'Brakes', CHIP.book] },
    )
  }

  if (intent === 'hours') {
    return done(`${HOURS_LINE} Ring or WhatsApp us on ${WA} any time and we’ll tell you when we can be with you.`, {
      chips: [CHIP.book, CHIP.whatsapp],
    })
  }

  if (intent === 'location') {
    return done(
      `We’re a mobile mechanic and recovery service, so you don’t come to us — we come to you. We’re based in Droylsden (${BIZ.postcode}) and cover East Manchester. ${BIZ.coverageBlurb}`,
      { chips: [CHIP.maps, CHIP.book, CHIP.whatsapp] },
    )
  }

  // FAQ sweep — word-boundary matched.
  for (const f of FAQ) {
    if (anyWord(t, f.q)) {
      return done(f.a, { intent: 'other', chips: [CHIP.book, CHIP.whatsapp] })
    }
  }

  // Honest not-known. Never invent.
  return done(
    `Good question — and I’d rather not guess. Tell me what the car’s actually doing (a noise, a light, won’t start, or you need recovering?) and I’ll tell you if it’s us, or put you straight to Ryan on ${WA}.`,
    { intent: 'other', chips: ['Won’t start', 'I’ve broken down', CHIP.whatsapp] },
  )
}

/* --------------------------------------------------------------- n8n call */

/** Every response shape n8n might hand back, in the order we've actually seen them. */
function pluck(data: unknown): string | undefined {
  if (typeof data === 'string') return data.trim() || undefined
  if (!data || typeof data !== 'object') return undefined
  const first = (Array.isArray(data) ? data[0] : data) as Record<string, any>
  const cands = [
    first?.reply,
    first?.output,
    first?.text,
    first?.message?.content,
    first?.choices?.[0]?.message?.content,
    first?.content?.[0]?.text,
    first?.data?.reply,
  ]
  for (const c of cands) if (typeof c === 'string' && c.trim()) return c.trim()
  return undefined
}

export async function askRev(message: string, history: Msg[]): Promise<AiReply> {
  const local = localAnswer(message, history)
  if (!WEBHOOK) return local

  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS)
  try {
    const res = await fetch(WEBHOOK, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        clientId: CLIENT_ID,
        channel: 'website',
        message,
        history: history.slice(-10),
        context: {
          business: BIZ.fullName,
          base: BIZ.fullAddress,
          mobile: true,
          hours: HOURS_SUMMARY,
          noPrices: true,
          notOffered: NOT_OFFERED.map((n) => n.label),
          askOwner: ASK_OWNER.map((n) => n.label),
          services: SERVICES.map((s) => ({ id: s.id, name: s.name, does: s.signals })),
        },
      }),
      signal: ctrl.signal,
    })
    if (!res.ok) return local
    const data = await res.json().catch(() => null)
    if (data && (data as Record<string, unknown>).ok === false) return local
    const text = pluck(data)
    if (!text) return local
    const d = data as Record<string, any>
    return {
      text,
      intent: (d?.intent as Intent) ?? local.intent,
      serviceId: (d?.serviceId as string) ?? local.serviceId,
      chips: (d?.chips as string[]) ?? local.chips,
      live: true,
    }
  } catch {
    return local
  } finally {
    clearTimeout(timer)
  }
}

/** Back-compat aliases so any stray import name still resolves. */
export const askDash = askRev
export const askSparky = askRev
export const askDahlia = askRev
export const aiIsLive = () => !!WEBHOOK
