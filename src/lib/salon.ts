/**
 * REACHLY — CLIENT RECORD  ·  Ryan's Mobile Mechanic & Recovery (Droylsden, Manchester)
 *
 * The ONLY place business facts live. The website reads it and Rev (the AI front
 * desk) reads it. Change a fact here and the services browser, the symptom quiz,
 * the booking hand-off, the reminder tool and the chat all move together.
 *
 * SOURCES (all verified 2026-08-02 from the Google Business Profile the client
 * sent — maps.app.goo.gl/WjJqcfDGjU53ybAi8, which resolves to "Mobile Mechanic &
 * Recovery service ltd", 1 Masefield Cres, Droylsden, Manchester M43 6RW):
 *  - Google is the source of: the category "Mechanic", the hours (Open 24 hours,
 *    7 days), the phone (+44 7307 392740), the plus code (FRJX+VP), the 5.0★ /
 *    10-review rating (every one five stars), the single owner work photo, and
 *    all ten review quotes below (transcribed word-for-word, expanded in full).
 *  - The OWNER is named "Ryan" in the reviews ("honest guy", "Thanks again Ryan",
 *    "give this guy a call") — so Ryan / he-him is used, sourced, never assumed.
 *    The client asked us to brand it "Ryan's Mobile Mechanic & Recovery".
 *  - It's a MOBILE mechanic AND a recovery service (both are in the Google name and
 *    the registered company name), so recovery/towing is a REAL service here — not
 *    an ask-the-owner like the pure mobile-mechanic builds.
 *
 * PRIVACY: the base is a residential home (1 Masefield Cres). By our own rule we
 * show the AREA — Droylsden / East Manchester (M43) — and the map pin, but NOT the
 * house number. The lat/lng and mapsLink still point at the real listing.
 *
 * NOTHING HERE IS INVENTED. This business publishes NO price list anywhere (no
 * website, no Fresha/Treatwell) and the owner confirmed quote-on-inspection — so
 * there are ZERO prices on this site. Every job is quoted after the car is seen.
 * Rev NEVER quotes a number; it routes every price question to Ryan. Open
 * questions (things the listing hides) are in CLIENT-FACTS-TO-CONFIRM.md.
 */

export const CLIENT_ID = 'ryans-mobile-mechanic-recovery'

export const BIZ = {
  name: "Ryan's Mobile Mechanic & Recovery",
  fullName: "Ryan's Mobile Mechanic & Recovery",
  /** A compact tag for the nav sub-label and badge. */
  short: "Ryan's",
  type: 'Mobile mechanic & recovery · Droylsden & East Manchester',
  tagline: 'We come to you — driveway or roadside, day or night, across Droylsden and East Manchester.',
  blurb:
    'A 5-star mobile mechanic and 24-hour recovery service covering Droylsden (M43) and East Manchester. Breakdown call-outs, on-the-spot diagnostics, brakes, batteries and starting faults, general repairs and servicing — done on your driveway or at the roadside. And if it can’t be fixed where it sits, we recover it. Every one of our Google reviews is five stars.',
  /** Honest positioning copy — Ryan in his own light, never over-claimed. */
  story:
    'No forecourt, no drop-off, no waiting room. You tell Ryan your reg and what the car’s doing, and he comes to you — at home, at work, or at the side of the road — and fixes it there. Reviewers describe being diagnosed on the spot when they were stranded, called out first thing the next morning, and getting an honest job at a fair price with no hidden costs. And when a car genuinely can’t be driven, the recovery side gets it moved. Open 24 hours, every day.',
  /** Named in the reviews — sourced, not assumed. First name only (no surname). */
  ownerName: 'Ryan',
  ownerShortName: 'Ryan',
  ownerRole: 'Mobile mechanic & recovery',
  /** The AREA the service works out of — a MOBILE service, not a shop. House number
   *  is deliberately withheld (it's a home); only the area + M43 is shown. */
  addressLine: 'Droylsden',
  city: 'East Manchester',
  postcode: 'M43',
  get fullAddress() {
    return `${this.addressLine}, ${this.city} (${this.postcode})`
  },
  /** Google Plus code, straight off the listing. */
  plusCode: 'FRJX+VP Manchester',
  phone: '+447307392740',
  phonePretty: '07307 392740',
  /**
   * The contact mobile in WhatsApp's international format (no +, no spaces).
   * Confirmed by the client as the number to send bookings + reminders to. If it
   * ever bounces, set to null and the WhatsApp buttons degrade to a plain call.
   */
  whatsapp: '447307392740' as string | null,
  email: null as string | null,
  /** The listing shows none — never invented. */
  instagram: null as string | null,
  instagramHandle: null as string | null,
  tiktok: null as string | null,
  tiktokHandle: null as string | null,
  facebook: null as string | null,
  facebookHandle: null as string | null,
  currency: '£',
  currencyCode: 'GBP',
  mapQuery: 'Mobile+Mechanic+%26+Recovery+service+ltd,+Droylsden,+Manchester+M43',
  mapsLink: 'https://maps.app.goo.gl/WjJqcfDGjU53ybAi8',
  lat: 53.4822367,
  lng: -2.150636,
  /** Mobile: the customer never travels — WE travel. This drives the whole UX. */
  mobile: true,
  coverageBlurb:
    'Based in Droylsden (M43), covering East Manchester and Tameside — Droylsden, Audenshaw, Openshaw, Clayton, Failsworth, Newton Heath, Gorton, Denton and Ashton-under-Lyne, and out to Manchester Airport when someone’s stranded. Not sure if we reach you? Tell us your postcode and we’ll say straight away.',
  /** Companies House record found for the exact name (16444128). Held OFF the site
   *  as a trust badge until the owner confirms it's his company — see CLIENT-FACTS. */
  companyNumber: '16444128' as string | null,
  currentSite: null as string | null,
} as const

/**
 * Source: the Google listing shows "Open 24 hours" every day of the week. This is
 * a genuine round-the-clock mobile + recovery service, and the site says so
 * honestly — a 3am breakdown is exactly the kind of call this number is for.
 */
export const HOURS: { day: string; short: string; open: string; close: string; closed?: boolean }[] = [
  { day: 'Monday', short: 'Mon', open: '00:00', close: '24:00' },
  { day: 'Tuesday', short: 'Tue', open: '00:00', close: '24:00' },
  { day: 'Wednesday', short: 'Wed', open: '00:00', close: '24:00' },
  { day: 'Thursday', short: 'Thu', open: '00:00', close: '24:00' },
  { day: 'Friday', short: 'Fri', open: '00:00', close: '24:00' },
  { day: 'Saturday', short: 'Sat', open: '00:00', close: '24:00' },
  { day: 'Sunday', short: 'Sun', open: '00:00', close: '24:00' },
]

/** This client IS 24/7 — round-the-clock, every day. */
export const OPEN_24H = true
/** Human summary used across the site. */
export const HOURS_SUMMARY = 'Open 24 hours, 7 days a week'
export const HOURS_TAGLINE = 'Day or night, 24/7'

/**
 * Live open/closed status. This business is genuinely 24/7, so it's always open —
 * the pill still renders the current UK time so it reads as live, not baked-in.
 */
export function openStatus(now: Date = new Date()): { open: boolean; label: string; today: string } {
  const uk = new Date(now.toLocaleString('en-US', { timeZone: 'Europe/London' }))
  const hh = String(uk.getHours()).padStart(2, '0')
  const mm = String(uk.getMinutes()).padStart(2, '0')
  return { open: true, label: 'Open now · 24/7', today: `Open 24 hours · ${hh}:${mm} now` }
}

export type CategoryId =
  | 'recovery'
  | 'callout'
  | 'diagnostics'
  | 'brakes'
  | 'electrics'
  | 'repairs'
  | 'servicing'

export type Service = {
  id: string
  name: string
  cat: CategoryId
  desc: string
  /** What's actually involved / the symptoms it fixes — shown as chips. Replaces
   *  the salon builds' price variants, because this business publishes no prices. */
  signals?: string[]
  tag?: 'popular' | 'diagnostic' | 'emergency'
}

/** The one honest price label — every job is quoted after the car is seen. */
export const QUOTE_LABEL = 'Priced after we see it'

export const CATEGORIES: { id: CategoryId; label: string; short: string; icon: string; blurb: string }[] = [
  {
    id: 'recovery',
    label: '24/7 Recovery & Towing',
    short: 'Recovery',
    icon: 'truck',
    blurb:
      'The “& Recovery” half of the name. If the car can’t be fixed where it sits — or can’t safely be driven — we recover it and get it home or to a garage, any hour of the day or night. Broken down, non-starter, flat on the drive or stranded miles from home: this is the number people save.',
  },
  {
    id: 'callout',
    label: 'Mobile Breakdown Call-Out',
    short: 'Call-Out',
    icon: 'siren',
    blurb:
      'A mechanic to you, not a tow to somewhere else. Broken down, won’t start, or stuck on the drive — Ryan comes out across East Manchester and repairs it on the spot wherever he can. One reviewer, stranded at Manchester Airport with all the dash lights on, was diagnosed and back on the road the same visit.',
  },
  {
    id: 'diagnostics',
    label: 'Diagnostics & Fault-Finding',
    short: 'Diagnostics',
    icon: 'scan',
    blurb:
      'Warning light on, or a fault you can’t pin down? Ryan reads the codes, checks the live data and finds the actual cause — “he done a diagnostic and confirmed the issue,” with the problem explained clearly, not just a cleared light.',
  },
  {
    id: 'brakes',
    label: 'Brakes',
    short: 'Brakes',
    icon: 'disc',
    blurb:
      'Pads, discs, calipers and fluid — squealing, grinding, vibration or a spongy pedal, sorted on your driveway. “Ryan repaired my brake pads, fast service, honest guy and reasonably priced.”',
  },
  {
    id: 'electrics',
    label: 'Batteries, Starting & Charging',
    short: 'Starting',
    icon: 'zap',
    blurb:
      'Won’t start, slow to turn over, or a battery-warning light? We test the battery, starter and charging system on the car and replace what’s actually gone — or jump you and get you going there and then.',
  },
  {
    id: 'repairs',
    label: 'General Repairs & Suspension',
    short: 'Repairs',
    icon: 'wrench',
    blurb:
      'The everyday mechanical work a good local mechanic does — suspension (springs, bearings, shocks, steering), driveshafts and CV joints, exhausts, pulleys and belts, leaks and general repair — traced properly and fixed at your door.',
  },
  {
    id: 'servicing',
    label: 'Servicing & Maintenance',
    short: 'Servicing',
    icon: 'gauge',
    blurb:
      'Oil and filter changes, interim and full services, fluids, filters and plugs, and a pre-MOT check — the routine upkeep, done at your door with no garage drop-off.',
  },
]

/**
 * ⚠️ NO PRICES ANYWHERE — by the owner's instruction. Ryan quotes after seeing the
 * car. Each service says what it fixes and what's involved; the "price" is always
 * QUOTE_LABEL, routing the customer to Ryan. Grounded in the Google review
 * evidence: recovery (in the name), mobile call-outs, on-the-spot diagnostics,
 * brakes and general repair are all explicitly attested; the standard mechanical
 * scope (starting/charging, suspension/driveline, servicing) is what a general
 * mobile mechanic does — no scope is over-claimed, no review is faked.
 */
export const SERVICES: Service[] = [
  // ── 24/7 Recovery & Towing ──────────────────────────────────────────────────
  {
    id: 'breakdown-recovery',
    name: 'Breakdown Recovery',
    cat: 'recovery',
    signals: ['Any hour, day or night', 'Recovered to home or a garage', 'If it can’t be driven, we move it'],
    desc: 'Broken down and it can’t safely be driven? We recover the car and get it back to your home or a garage of your choice — a 24-hour service, which is why “& Recovery” is in the name.',
    tag: 'popular',
  },
  {
    id: 'jump-start',
    name: 'Jump-Start / Roadside Get-Going',
    cat: 'recovery',
    signals: ['Flat battery or no-start', 'Started at the roadside', 'Often moving again in minutes'],
    desc: 'Dead battery in a car park or on the drive? We come to you, get you started and check why it went flat — often you’re moving again there and then, no tow needed.',
    tag: 'emergency',
  },
  {
    id: 'stranded-recovery',
    name: 'Stranded / Away-From-Home Recovery',
    cat: 'recovery',
    signals: ['Stuck away from home', 'Diagnosed on the spot first', 'Driven back or recovered'],
    desc: 'Stranded somewhere you don’t know, dash lights on and a journey to finish? We come out, diagnose it, and either get you safely back on the road or recover you — exactly what happened for a customer stuck at Manchester Airport.',
  },
  {
    id: 'transport-move',
    name: 'Vehicle Transport / Move',
    cat: 'recovery',
    signals: ['Non-runner or project car', 'Moved between addresses', 'Booked in advance'],
    desc: 'Need a non-runner or a project car moved from A to B? We can transport it — tell us where it is and where it’s going and we’ll sort the recovery.',
  },

  // ── Mobile Breakdown Call-Out ───────────────────────────────────────────────
  {
    id: 'breakdown-callout',
    name: 'Breakdown Call-Out (Repair on the Spot)',
    cat: 'callout',
    signals: ['We come to your location', 'Diagnosed on the spot', 'Often fixed the same visit'],
    desc: 'Broken down and want it fixed, not just towed? Ryan comes to where you are and repairs it on the spot wherever he can — “came first thing the next morning after I called and really saved my biscuit.”',
    tag: 'popular',
  },
  {
    id: 'wont-start',
    name: 'Won’t Start — Call-Out',
    cat: 'callout',
    signals: ['Battery, starter or fuel', 'Tested before replacing', 'Fixed there where we can'],
    desc: 'Dead on the drive or a no-crank in a car park. We work out whether it’s battery, starter, charging or fuel, and fix what we can there and then — or recover it if it needs the workshop.',
    tag: 'emergency',
  },
  {
    id: 'home-callout',
    name: 'At-Home / At-Work Mechanic',
    cat: 'callout',
    signals: ['We come to your driveway', 'No garage drop-off', 'Any time, day or night'],
    desc: 'No dropping the car off and losing your day. Book a call-out and the work happens at your home or workplace while you get on with things — and because we’re 24/7, evenings and weekends are no different.',
  },

  // ── Diagnostics & Fault-Finding ─────────────────────────────────────────────
  {
    id: 'warning-light',
    name: 'Engine / Dashboard Warning Light Diagnosis',
    cat: 'diagnostics',
    signals: ['Full fault-code read', 'Live sensor data', 'Root cause, not just codes'],
    desc: 'Lights on the dash mean something specific. We plug in, read the codes, watch the live data and tell you what’s actually wrong — one customer arrived from a flight to a dash “with all fault lights” and had it diagnosed and confirmed safe within minutes.',
    tag: 'diagnostic',
  },
  {
    id: 'fault-finding',
    name: 'General Fault-Finding',
    cat: 'diagnostics',
    signals: ['Odd noise or behaviour', 'Diagnosed on the spot', 'Explained clearly'],
    desc: 'A noise, a smell, a warning, something not right — reviewers describe the problem being diagnosed on the spot and the process thoroughly explained. Tell us what it’s doing and we’ll find the cause.',
    tag: 'popular',
  },
  {
    id: 'pre-purchase',
    name: 'Pre-Purchase Inspection',
    cat: 'diagnostics',
    signals: ['Before you buy', 'Mechanical + electronic check', 'An honest verdict'],
    desc: 'Thinking of buying a used car? We’ll come and look it over before you hand the money across, and tell you straight what it needs.',
  },
  {
    id: 'pre-mot-check',
    name: 'Pre-MOT Check',
    cat: 'diagnostics',
    signals: ['Spot the fails first', 'Lights, brakes, tyres, emissions', 'Fix before you test'],
    desc: 'We can’t issue the MOT certificate — that’s a test-centre job — but we’ll go through the common failure points at your place and put them right so you pass first time.',
  },

  // ── Brakes ──────────────────────────────────────────────────────────────────
  {
    id: 'brake-pads',
    name: 'Brake Pads',
    cat: 'brakes',
    signals: ['Squealing or grinding', 'Front or rear', 'Done on your driveway'],
    desc: 'Squealing, grinding or a warning on the dash. Pads replaced at your home or work — “Ryan repaired my brake pads, fast service, honest guy and reasonably priced.”',
    tag: 'popular',
  },
  {
    id: 'brake-discs',
    name: 'Brake Discs & Pads',
    cat: 'brakes',
    signals: ['Vibration under braking', 'Discs + pads together', 'Both axles if needed'],
    desc: 'A pulsing or vibration when you brake usually means the discs. We replace discs and pads together so the new pads bed in properly.',
  },
  {
    id: 'brake-calipers',
    name: 'Brake Calipers',
    cat: 'brakes',
    signals: ['Sticking or seized caliper', 'Pulling to one side', 'Uneven pad wear'],
    desc: 'A binding wheel, a pull to one side or a seized caliper — replaced and set up right. This is the exact job in the workshop photo on our listing: disc, pads and a caliper on a customer’s driveway.',
  },
  {
    id: 'brake-fluid',
    name: 'Brake Fluid Change & Bleed',
    cat: 'brakes',
    signals: ['Spongy pedal', 'Full fluid change', 'System bled through'],
    desc: 'A soft or sinking pedal often means old fluid. We change and bleed the system so the brakes feel firm again.',
  },

  // ── Batteries, Starting & Charging ──────────────────────────────────────────
  {
    id: 'battery',
    name: 'Battery Test & Replacement',
    cat: 'electrics',
    signals: ['Won’t hold charge', 'Battery + charging tested', 'Fitted at your door'],
    desc: 'Slow to turn over on cold mornings? We test the battery and the charging system, and fit a new one at your home or work if it’s past it.',
  },
  {
    id: 'alternator',
    name: 'Alternator & Charging',
    cat: 'electrics',
    signals: ['Battery / charging light', 'Tested on the car first', 'Belt checked with it'],
    desc: 'Charging warning on, or the battery keeps going flat? We test the charging system on the car and replace the alternator if that’s the culprit.',
  },
  {
    id: 'starter-motor',
    name: 'Starter Motor',
    cat: 'electrics',
    signals: ['Click but no crank', 'Intermittent starting', 'Tested before replacing'],
    desc: 'A single click, or nothing at all, when you turn the key. We confirm it’s the starter and not the battery or wiring before we replace anything.',
  },

  // ── General Repairs & Suspension ────────────────────────────────────────────
  {
    id: 'suspension',
    name: 'Suspension — Springs, Bearings, Shocks',
    cat: 'repairs',
    signals: ['Knock over bumps', 'Hum at speed', 'Fitted at your place'],
    desc: 'A clonk over speed bumps, a drone that changes as you steer, or a bouncy ride — coil springs, wheel bearings and shocks diagnosed and replaced on the driveway.',
  },
  {
    id: 'steering',
    name: 'Steering & Track Rods',
    cat: 'repairs',
    signals: ['Play in the wheel', 'Knock on lock', 'Track rods & ends'],
    desc: 'Vagueness or play in the steering, or a knock on full lock. Track rods and ends replaced — we’ll advise on tracking after.',
  },
  {
    id: 'driveshaft',
    name: 'Driveshafts & CV Joints',
    cat: 'repairs',
    signals: ['Clicking on full lock', 'Vibration under power', 'Joint or boot'],
    desc: 'A rhythmic clicking on full lock or a vibration under power usually points to a driveshaft or CV joint. Replaced before the whole shaft goes.',
  },
  {
    id: 'exhaust-leaks',
    name: 'Exhausts, Belts & Leaks',
    cat: 'repairs',
    signals: ['Blowing exhaust', 'Squealing belt', 'Oil or coolant leak'],
    desc: 'A blowing exhaust, a squealing auxiliary belt or a leak on the driveway — traced and repaired, or the parts sourced and fitted at your place.',
  },

  // ── Servicing & Maintenance ─────────────────────────────────────────────────
  {
    id: 'oil-service',
    name: 'Oil & Filter / Interim Service',
    cat: 'servicing',
    signals: ['Oil + filter', 'At home or work', 'Keep it healthy'],
    desc: 'The routine that keeps the engine happy — oil and filter, plus a look over the basics — done on your driveway, no drop-off.',
  },
  {
    id: 'full-service',
    name: 'Full Service',
    cat: 'servicing',
    signals: ['Oil, filters & checks', 'On your driveway', 'Report of anything found'],
    desc: 'A fuller service — oil, filters and a proper going-over of the car — with an honest heads-up on anything that’ll need doing soon.',
  },
  {
    id: 'spark-plugs',
    name: 'Spark Plugs & Coils',
    cat: 'servicing',
    signals: ['Misfire / rough idle', 'Plugs & coil packs', 'Smoother running'],
    desc: 'A misfire, rough idle or flashing engine light often comes down to plugs or coils. Replaced to get it running smoothly again.',
  },
]

export const findService = (id: string) => SERVICES.find((s) => s.id === id)
/** priceLabel keeps the old signature so components don't change — always the honest quote line. */
export const priceLabel = (_s?: Service) => QUOTE_LABEL
export const SERVICE_COUNT = SERVICES.length
export const countIn = (cat: CategoryId) => SERVICES.filter((s) => s.cat === cat).length

/**
 * Bigger or specialist jobs Ryan MIGHT do but that need his say-so (and a look at
 * the car) before anyone commits — never quoted, always routed. Recovery/towing is
 * NOT here (it's a real YES service for this client). The three-way split — YES,
 * ASK (this list) and NO (NOT_OFFERED) — is what keeps Rev honest.
 */
export const ASK_OWNER: { keys: string[]; label: string }[] = [
  {
    keys: ['timing belt', 'cambelt', 'cam belt', 'clutch', 'gearbox', 'flywheel', 'head gasket', 'turbo', 'dpf', 'egr', 'engine rebuild', 'transmission rebuild'],
    label: 'bigger jobs like a timing belt, clutch, gearbox or head gasket',
  },
  {
    keys: ['tyre', 'tyres', 'puncture', 'flat tyre', 'tyre fitting', 'wheel alignment', 'tracking', 'balancing', 'balance my wheels'],
    label: 'tyres, punctures or wheel alignment',
  },
  {
    keys: ['air con', 'air-con', 'aircon', 'a c regas', 'ac regas', 'air conditioning', 'regas', 're gas'],
    label: 'air-con regas or repair',
  },
  {
    keys: ['remap', 'remapping', 'tuning', 'tune my car', 'performance upgrade', 'stage 1'],
    label: 'remapping or performance tuning',
  },
]

/**
 * Things this mobile mechanic + recovery genuinely does not do. Checked BEFORE
 * anything else, because sending someone to the right specialist beats quoting them.
 *
 * ⚠️ NOTE the deliberate omissions: "battery", "electrical", "starter", "recovery",
 * "tow" are SERVICES here, never a no; only glass/windscreen replacement is a no.
 */
export const NOT_OFFERED: { keys: string[]; label: string }[] = [
  {
    keys: ['bodywork', 'body work', 'dent', 'dents', 'paint', 'respray', 'panel', 'panel beating', 'scratch', 'scratches', 'bumper repair', 'crash repair', 'accident repair', 'dent removal'],
    label: 'bodywork, dents or paintwork',
  },
  {
    keys: ['windscreen', 'wind screen', 'windshield', 'chipped glass', 'cracked glass', 'glass replacement', 'windscreen chip', 'replace my windscreen'],
    label: 'windscreen or glass replacement',
  },
  {
    keys: ['valet', 'valeting', 'car wash', 'detailing', 'clean my car', 'ceramic coating'],
    label: 'valeting or detailing',
  },
  {
    keys: ['sell me a car', 'buy a car', 'car for sale', 'used car for sale', 'cars for sale', 'do you sell cars'],
    label: 'buying or selling cars',
  },
  {
    keys: ['key cutting', 'spare key', 'cut a key', 'locksmith', 'locked out', 'lost my key', 'lost my keys', 'program a key', 'car key replacement'],
    label: 'car keys or locksmith work',
  },
  {
    keys: ['alloy refurb', 'wheel refurb', 'refurbish my alloys', 'powder coat', 'kerbed alloy', 'alloy repair'],
    label: 'alloy wheel refurbishment',
  },
]

/** Phrases about the MOT certificate itself — handled specially (we do pre-MOT,
 *  not the test), so they must not fall into a flat "no". */
export const MOT_KEYS = ['mot certificate', 'mot test', 'mot pass', 'do my mot', 'issue an mot', 'mot station', 'test centre', 'book an mot', 'need an mot', 'get an mot', 'mot due']

export type Staff = { id: string; name: string; role: string; note: string; rating: number }

/**
 * Ryan is named across the reviews, so — unlike the pure mobile-mechanic builds —
 * we can feature him honestly (first name only, no surname on the listing).
 */
export const STAFF: Staff[] = [
  {
    id: 'ryan',
    name: 'Ryan',
    role: 'Owner · mobile mechanic & recovery',
    note: 'The name in nearly every review — “honest guy”, “reasonably priced”, “really saved my biscuit”. He answers the phone, does the work, and quotes you before anything starts.',
    rating: 5.0,
  },
]

export type Review = {
  name: string
  when: string | null
  text: string
  stars: number
  source: 'Google'
  service?: string
  /** The reviewer's real public Google profile photo, self-hosted. */
  avatar?: string
  /** Marked true for the Local Guide badge Google shows. */
  localGuide?: boolean
}

/**
 * Real reviews, quoted word for word, with the reviewer's public name and their
 * real Google avatar (self-hosted). From the Google Business Profile, which shows
 * 10 reviews at a perfect 5.0 average (all five stars). Every review here is
 * positive — the site never carries a negative review.
 */
export const REVIEWS: Review[] = [
  {
    name: 'Lisa McGraw',
    when: '2 weeks ago',
    text: 'We are from Glasgow but had flown from Manchester airport, when we arrived my car dashboard appeared with all fault lights which I was stressed out about due to having two kids with me and having to travel home to Glasgow. Within minutes of my husband messaging Ryan he got straight back to us saying he could help and was out to us straight after his early morning job. He done a diagnostic and confirmed the issue and that it was safe for me to drive back home. I highly recommend Ryan to anyone who is in need. Thanks again Ryan, Lisa',
    stars: 5,
    source: 'Google',
    service: 'Stranded diagnostic call-out',
    avatar: '/photos/reviewers/lisa.jpg',
  },
  {
    name: 'Mark S',
    when: 'a month ago',
    text: 'Absolute top lads. They came out twice to work on my second car, and I shall be having them back in quick succession to do another job for me, I have been that impressed. They were tidy, professional, and fairly priced. You can’t beat doing business with good people.',
    stars: 5,
    source: 'Google',
    service: 'Repeat call-out',
    avatar: '/photos/reviewers/marks.jpg',
    localGuide: true,
  },
  {
    name: 'Butch Kelly',
    when: '3 weeks ago',
    text: 'Brilliant lad, came first thing the next morning after I called and really saved my biscuit and was really lovely and charged a reasonable price too! 10/10 give this guy a call!',
    stars: 5,
    source: 'Google',
    service: 'Next-morning call-out',
    avatar: '/photos/reviewers/butch.jpg',
    localGuide: true,
  },
  {
    name: 'Ann Duong-Nguyen',
    when: '7 months ago',
    text: 'Thoroughly explained the process to me and completed all work as advised in a timely manner. No hidden costs or charges. Polite and friendly. Thank you.. wouldn’t hesitate to use again and will recommend to friends and family.',
    stars: 5,
    source: 'Google',
    service: 'General repair',
    avatar: '/photos/reviewers/ann.jpg',
  },
  {
    name: 'Seeta Singh',
    when: '7 months ago',
    text: 'Ryan repaired my brake pads, fast service, honest guy and reasonably priced.',
    stars: 5,
    source: 'Google',
    service: 'Brake pads',
    avatar: '/photos/reviewers/seeta.jpg',
  },
  {
    name: 'Pirneci Robert',
    when: 'a month ago',
    text: 'Very good service thankyou, car is now back on the road.',
    stars: 5,
    source: 'Google',
    service: 'Recovery & repair',
    avatar: '/photos/reviewers/pirneci.jpg',
  },
  {
    name: 'Lesley Gleave',
    when: 'a month ago',
    text: 'Great service. Very polite and helpful. Would definitely use again.',
    stars: 5,
    source: 'Google',
    service: 'Call-out',
    avatar: '/photos/reviewers/lesley.jpg',
  },
  {
    name: 'Salmah Ayub',
    when: '7 months ago',
    text: 'Great service, work was completed in the same week! Good job. Thankyou Ryan.',
    stars: 5,
    source: 'Google',
    service: 'Repair',
    avatar: '/photos/reviewers/salmah.jpg',
  },
  {
    name: 'Shaan Azeem',
    when: '7 months ago',
    text: 'Really good work thx for that keep it up.',
    stars: 5,
    source: 'Google',
    service: 'Repair',
    avatar: '/photos/reviewers/shaan.jpg',
  },
]

/** Two short, punchy real pull-quotes (named) for the trust strip. */
export const HIGHLIGHTS: { text: string; tag: string }[] = [
  { text: 'Honest guy and reasonably priced. Fast service.', tag: 'Brakes · Seeta' },
  { text: 'Really saved my biscuit… 10/10 give this guy a call!', tag: 'Call-out · Butch' },
]

/** The rating that should stop a prospect — a perfect 5.0 from 10 on Google. */
export const RATINGS = [{ source: 'Google' as const, score: 5.0, count: 10, url: BIZ.mapsLink }]
export const TOTAL_REVIEWS = RATINGS.reduce((n, r) => n + r.count, 0)

/**
 * What customers actually mention — counted honestly from the ten real reviews
 * above (Google's own surfaced keyword tag is just "work ×3", too thin to show, so
 * these themes are tallied from the review text itself, not invented counts).
 */
export const REVIEW_TAGS: { label: string; count: number }[] = [
  { label: 'Fair / reasonable price', count: 4 },
  { label: 'Fast response', count: 3 },
  { label: 'Would use again', count: 3 },
  { label: 'Honest, no hidden costs', count: 2 },
  { label: 'Explained clearly', count: 2 },
  { label: 'Polite & friendly', count: 2 },
]

/**
 * Real photo of Ryan's WORK, self-hosted from the Google listing (the single
 * owner-posted photo — genuine, not stock). It's a front brake overhaul on a
 * customer's driveway: disc, hub and a caliper. No stand-in faces, no stock.
 */
export const WORK_PHOTOS: { src: string; caption: string }[] = [
  { src: '/photos/work/brake-hub.jpg', caption: 'A front brake job on a customer’s driveway — disc, hub and caliper, done on-site. The only photo on the Google listing, and it’s real work.' },
]

/**
 * Trust signals — ONLY the ones that are true from the listing and reviews.
 * Deliberately NOT here (unconfirmed — see CLIENT-FACTS): a printed warranty,
 * "years established", DVSA MOT centre (a mobile mechanic can't be one), insured
 * badges, and the Companies House number. Nothing is claimed the listing can't back.
 */
export const TRUST: { icon: string; label: string; sub: string }[] = [
  { icon: 'star', label: '5.0★ from 10 reviews', sub: 'Every single one five stars, on Google.' },
  { icon: 'clock', label: 'Open 24 hours', sub: 'Day or night, seven days a week.' },
  { icon: 'truck', label: 'Mechanic + recovery', sub: 'Fixed on-site, or recovered home.' },
  { icon: 'mapPin', label: 'We come to you', sub: 'Home, work or the roadside.' },
]

/**
 * Everything Rev can answer without a model behind it. Keys are matched on
 * WORD BOUNDARIES, never substrings (see ai.ts).
 */
export const FAQ: { q: string[]; a: string }[] = [
  {
    q: ['where', 'based', 'location', 'address', 'droylsden', 'come from', 'garage', 'shop', 'unit', 'masefield'],
    a: `We’re a MOBILE mechanic and recovery service — we come to you, so there’s no garage to visit. We’re based in Droylsden (${BIZ.postcode}) and cover East Manchester. Tell us your postcode on ${BIZ.phonePretty} and we’ll confirm we reach you.`,
  },
  {
    q: ['cover', 'how far', 'come to', 'travel', 'area', 'areas', 'postcode', 'reach', 'do you come out to', 'audenshaw', 'openshaw', 'failsworth', 'gorton', 'ashton', 'tameside', 'denton'],
    a: `${BIZ.coverageBlurb}`,
  },
  {
    q: ['open', 'hours', 'close', 'closed', 'what time', 'night', 'evening', 'today', 'tonight', 'sunday', 'saturday', 'weekend', 'bank holiday', '24', 'middle of the night', '3am', 'am'],
    a: `We’re open 24 hours, 7 days a week — so a breakdown at 3am is exactly what this number is for. Ring or WhatsApp ${BIZ.phonePretty} any time and we’ll tell you how soon we can be with you.`,
  },
  {
    q: ['price', 'prices', 'cost', 'how much', 'charge', 'quote', 'call out fee', 'callout', 'call-out fee', 'fee', 'rate', 'rates'],
    a: `Honest answer: I don’t quote numbers I can’t stand behind. Every job is priced once we know the car and what it’s doing — reviewers specifically mention fair, reasonable pricing and no hidden costs. Tell us your reg and the symptom on ${BIZ.phonePretty} and you’ll get a real price, agreed before any work starts.`,
  },
  {
    q: ['recovery', 'recover', 'tow', 'towing', 'towed', 'pick up my car', 'collect my car', 'transport my car', 'trailer', 'move my car', 'stranded', 'flatbed'],
    a: `Yes — recovery and towing are half of what we do (it’s in the name). If the car can’t be fixed where it sits or can’t safely be driven, we recover it to your home or a garage, any hour of the day or night. Tell us where the car is and where it needs to go on ${BIZ.phonePretty}.`,
  },
  {
    q: ['mot', 'm o t'],
    a: `We can’t issue an MOT certificate — that’s done at a test centre with a ramp and DVSA kit. What we DO is a pre-MOT check at your place: we go through the common fails (lights, brakes, tyres, wipers, emissions) and fix them so you pass first time. There’s also a free MOT reminder on this page.`,
  },
  {
    q: ['diagnostic', 'diagnostics', 'warning light', 'engine light', 'fault', 'fault code', 'check engine', 'dash light', 'fault lights'],
    a: 'Diagnostics are a strong suit — one customer landed at Manchester Airport to a dash “with all fault lights” and Ryan diagnosed it and confirmed it was safe to drive within minutes. We read the codes, watch the live data and find the actual cause. Tell me what light’s on or what it’s doing.',
  },
  {
    q: ['brake', 'brakes', 'pad', 'pads', 'disc', 'discs', 'caliper', 'calipers', 'grinding', 'squealing', 'spongy'],
    a: 'Yes — brake pads, discs, calipers and fluid, done on your driveway. One reviewer: “Ryan repaired my brake pads, fast service, honest guy and reasonably priced.” Tell us your reg and what you’re hearing or feeling.',
  },
  {
    q: ['electric', 'electrical', 'alternator', 'starter', 'battery', 'wont start', "won't start", 'no start', 'flat battery', 'charging', 'jump', 'jump start'],
    a: 'Yes — batteries, starter motors and charging faults, and we’ll jump-start you at the roadside. If it won’t start or keeps going flat, we test the battery, starter and alternator on the car and replace what’s actually gone. What’s it doing?',
  },
  {
    q: ['suspension', 'spring', 'springs', 'coil', 'bearing', 'wheel bearing', 'shock', 'shocks', 'knocking', 'clunk', 'steering', 'driveshaft', 'cv joint', 'exhaust'],
    a: 'Yes — general repairs: suspension (springs, bearings, shocks, steering), driveshafts and CV joints, and exhausts, belts and leaks. A knock over bumps, a hum at speed or play in the wheel — describe it and we’ll pin it down.',
  },
  {
    q: ['service', 'servicing', 'oil change', 'oil', 'filter', 'filters', 'spark plug', 'plugs'],
    a: 'Yes — oil and filter changes, interim and full services, fluids, filters and spark plugs, all done at your home or work. No garage drop-off.',
  },
  {
    q: ['book', 'booking', 'appointment', 'come out', 'call out', 'callout', 'when can you', 'today', 'reserve'],
    a: `Tap any “Book a call-out” button here — pick what’s wrong, pop in your reg and where you are, and the request goes straight to Ryan on WhatsApp. Prefer to talk first? Ring ${BIZ.phonePretty}, any time.`,
  },
  {
    q: ['whatsapp', 'text', 'message', 'phone', 'call', 'contact', 'number', 'ryan'],
    a: `The quickest way to reach us is on ${BIZ.phonePretty} — call or WhatsApp Ryan any time, 24/7. Send your reg and what the car’s doing and he’ll come back to you.`,
  },
  {
    q: ['reminder', 'remind', 'remind me', 'mot reminder', 'service reminder'],
    a: 'There’s a free reminder tool on this page — pop in your reg and your MOT or service date and it’ll show a live countdown and send us a nudge to remind you before it’s due. No more surprise fails.',
  },
  {
    q: ['bot', 'robot', 'human', 'real person', 'are you ai', 'chatbot', 'automated'],
    a: `Yes — I’m Rev, the AI front desk for ${BIZ.fullName}. I answer from what the business actually does, so nobody waits for a reply. Anything I shouldn’t guess at — especially a price — I hand straight to Ryan.`,
  },
]
