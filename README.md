# Ryan's Mobile Mechanic & Recovery — REACHLY site + AI front desk

A premium, real-time website and grounded AI concierge ("Rev") for **Ryan's Mobile
Mechanic & Recovery** — a 5-star, **24-hour** mobile mechanic and vehicle-recovery
service covering **Droylsden (M43) and East Manchester**. Built on the REACHLY
stack: Vite + React + TypeScript + Tailwind + Framer Motion + React Router.

Everything on the site is **real and sourced** from the business's Google Business
Profile (maps.app.goo.gl/WjJqcfDGjU53ybAi8). Nothing is invented.

## The golden rule here: no prices, ever
This business publishes **no price list** anywhere (no website, no Fresha/Treatwell)
and quotes every job after seeing the car. So there are **zero prices** on the site,
and Rev's headline invariant is that it **never emits a "£"** — every price question
routes to Ryan for a real quote. The hostile-test suite asserts this on every answer.

## What's real (all from the Google listing)
- **5.0★ from 10 reviews** — every one five stars; all 10 quotes transcribed word-for-word (positive only).
- **Owner: Ryan** (named across the reviews — "honest guy", "reasonably priced", "really saved my biscuit"). First name only.
- **Open 24 hours, 7 days.** Phone/WhatsApp **07307 392740**.
- **Base:** Droylsden, East Manchester (M43). *House number withheld — it's a home; only the area + map pin are shown.*
- **One real work photo** (the owner's brake/hub/caliper job on a driveway) + the 10 reviewers' real Google avatars, all self-hosted.

## Content model
- **Menu-gated layout** — hero + trust bar always show, then a sticky section menu; only the chosen section renders.
- **Three-bucket honesty** in the services browser and in Rev:
  - **YES** (recovery & towing, breakdown call-outs, diagnostics, brakes, batteries/starting, general repairs, servicing) → described + routed, never a number.
  - **ASK Ryan** (timing belt, clutch, gearbox, tyres, air-con, remap) → routed, never promised.
  - **NO** (bodywork, glass, valeting, car sales, keys, alloys) → a clean no, pointed elsewhere.
  - Specials: **recovery/towing is a real YES** here (it's in the name); **MOT** = pre-MOT check, not a certificate; **emergencies** = 999 + phone.
- **"Diagnose it" quiz** — symptom → likely real service (recovery folded in).
- **MOT / service reminder** — reg + due date → live countdown → opt-in prefills WhatsApp to Ryan.
- **On-site booking** — pick service + reg + location + preferred day/time (24/7 windows incl. overnight) → request delivered to Ryan's WhatsApp, pre-filled. No external booking links.
- **Owner dashboard** at `/owner` — captured bookings, reminders and the questions Rev answered.

## The AI (Rev)
Local, grounded, three-bucket brain in `src/lib/ai.ts`. No server, no key, no cost.
It only repeats facts from `src/lib/salon.ts` and routes anything uncertain (prices,
complaints, negotiation, emergencies) to Ryan. A live LLM layer is **one env var away**
(`VITE_N8N_AI_WEBHOOK`) — the page has a "want this automated?" card that asks Ryan first.

## Single source of truth
All business facts live in **`src/lib/salon.ts`** — the site and Rev both read it.

## Develop
```bash
npm install
npm run dev            # http://localhost:5185
npm run build          # type-check + production build (must be clean)
npm run test:hostile   # 45 hostile cases — must be green (no answer may contain £)
```

## Design
Midnight navy-black lit by a warm **amber recovery-beacon** accent (the rotating
light of a recovery truck), a cool steel-blue nod to Ryan's round "Mobile Mechanic"
logo badge, hot orange for the MOT countdown, signal red for emergencies only. Fonts:
Space Grotesk (display) + Inter (body) + Space Mono (eyebrows). Custom **beacon** logo
mark in `src/components/ui.tsx` + `public/mark.svg` (favicon), legible at 16px.

Open questions for the owner are in `CLIENT-FACTS-TO-CONFIRM.md`.
