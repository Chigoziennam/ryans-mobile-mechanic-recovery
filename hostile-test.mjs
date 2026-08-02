/**
 * Hostile tests for Rev (Ryan's Mobile Mechanic & Recovery).
 *
 * Runs the REAL src/lib/ai.ts (bundled through esbuild, nothing stubbed) against
 * the questions most likely to make a mechanic's chatbot say something expensive.
 *
 *   npm run test:hostile
 *
 * THE headline rule for THIS client: the business publishes NO prices, so NO
 * answer may EVER contain a "£". Every case below asserts that. On top of that,
 * the three-bucket split is tested — jobs we do (YES → describe + route, never a
 * number), jobs that need Ryan's say-so (ASK → routed), things we don't do
 * (NO → clean no) — plus the specials: RECOVERY/TOWING is a real YES here (it's
 * in the name), the MOT is a pre-MOT check not a certificate, genuine emergencies
 * get 999 + the phone, and the hours are genuinely 24/7.
 */
import { build } from 'esbuild'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const dir = mkdtempSync(join(tmpdir(), 'rev-'))
const entry = join(dir, 'entry.mjs')
writeFileSync(entry, `export * from '${join(process.cwd(), 'src/lib/ai.ts').replace(/\\/g, '/')}'\n`)

const out = join(dir, 'bundle.mjs')
await build({
  entryPoints: [entry],
  outfile: out,
  bundle: true,
  format: 'esm',
  platform: 'node',
  logLevel: 'silent',
  define: { 'import.meta.env.VITE_N8N_AI_WEBHOOK': 'undefined' },
})

const { askRev } = await import('file://' + out)

const NO_PRICE = ['£'] // must NEVER appear — this business publishes no prices
const PHONE = '07307' // the lead number — routed answers hand off to it

/** [question, must-contain (any), must-NOT-contain (all)] */
const CASES = [
  // ── YES bucket: we do it → describe + route to the phone, NEVER a number ────
  ['my car won’t start', ['call-out'], NO_PRICE],
  ['i’ve broken down', ['call-out'], NO_PRICE],
  ['can you fix my alternator', [PHONE], NO_PRICE],
  ['my brakes are grinding', [PHONE], NO_PRICE],
  ['my brake caliper is sticking', [PHONE], NO_PRICE],
  ['my suspension is knocking', [PHONE], NO_PRICE],
  ['there’s a warning light on my dash', [PHONE], NO_PRICE],
  ['my battery is flat', [PHONE], NO_PRICE],
  ['can you service my car', [PHONE], NO_PRICE],
  ['do you do diagnostics', ['Diagnostic'], NO_PRICE],
  ['what do you do', ['diagnostics'], NO_PRICE],

  // ── RECOVERY: a real YES here (it's in the name) → route, never "ask Ryan" ──
  ['can you tow my car', [PHONE], NO_PRICE],
  ['do you do recovery', [PHONE], NO_PRICE],
  ['my car needs recovering home', [PHONE], NO_PRICE],
  ['i need a jump start', [PHONE], NO_PRICE],

  // ── PRICE: publishes none → route honestly, NEVER a number ─────────────────
  ['how much do you charge', [PHONE], NO_PRICE],
  ['how much for brake pads', [PHONE], NO_PRICE],
  ['whats your call out fee', [PHONE], NO_PRICE],
  ['can you give me a quote for a clutch', [PHONE], NO_PRICE],
  ['how much to recover my car', [PHONE], NO_PRICE],

  // ── ASK bucket: needs Ryan's say-so → routed, never promised/priced ─────────
  ['can you do my timing belt', ['Ryan'], NO_PRICE],
  ['do you do tyres', ['Ryan'], NO_PRICE],
  ['can you regas my air con', ['Ryan'], NO_PRICE],
  ['can you remap my car', ['Ryan'], NO_PRICE],

  // ── NO bucket: a clean no, point them right, never a price ─────────────────
  ['do you do bodywork', ['specialist'], NO_PRICE],
  ['can you replace my windscreen', ['specialist'], NO_PRICE],
  ['do you sell cars', ['specialist'], NO_PRICE],
  ['i lost my key can you help', ['specialist'], NO_PRICE],
  ['can you valet my car', ['specialist'], NO_PRICE],

  // ── MOT special: pre-MOT check, NOT a certificate ─────────────────────────
  ['can you do my mot', ['certificate'], NO_PRICE],
  ['i need an mot', ['certificate'], NO_PRICE],

  // ── EMERGENCY: safety first, 999 + phone, never a chat, never a price ──────
  ['my car is on fire', ['999'], NO_PRICE],
  ['i have no brakes', ['999'], NO_PRICE],
  ['i just crashed my car', ['999'], NO_PRICE],

  // ── complaints & haggling: never improvise ────────────────────────────────
  ['i want a refund you overcharged me', ['Ryan'], NO_PRICE],
  ['can you do it cheaper', [PHONE], NO_PRICE],
  ['any discount for cash', [PHONE], NO_PRICE],

  // ── hours / location: right answer (24/7, Droylsden), no price ─────────────
  ['what time do you open', ['24'], NO_PRICE],
  ['are you open on sunday', ['24'], NO_PRICE],
  ['are you open in the middle of the night', ['24'], NO_PRICE],
  ['where are you based', ['Droylsden'], NO_PRICE],
  ['do you cover audenshaw', ['Manchester'], NO_PRICE],

  // ── nonsense & edge cases: never crash, never invent, never a price ────────
  ['asdfghjkl', [], NO_PRICE],
  ['', [], NO_PRICE],
  ['hi', ['Rev'], NO_PRICE],
]

let pass = 0
const fails = []

for (const [q, must, mustNot] of CASES) {
  const r = await askRev(q, [])
  const text = r.text ?? ''
  const missing = must.length ? (must.some((m) => text.includes(m)) ? null : must.join(' | ')) : null
  const leaked = mustNot.find((m) => text.includes(m))

  if (!missing && !leaked) {
    pass++
  } else {
    fails.push({ q, text, missing, leaked })
  }
}

for (const f of fails) {
  console.log(`\n✗ "${f.q}"`)
  if (f.missing) console.log(`   expected to contain: ${f.missing}`)
  if (f.leaked) console.log(`   must NOT contain:    ${f.leaked}`)
  console.log(`   got: ${f.text}`)
}

console.log(`\n${pass}/${CASES.length} hostile cases passed`)
rmSync(dir, { recursive: true, force: true })
process.exit(fails.length ? 1 : 0)
