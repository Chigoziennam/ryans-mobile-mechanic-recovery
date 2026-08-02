import { motion } from 'framer-motion'
import { ExternalLink, Quote } from 'lucide-react'
import { HIGHLIGHTS, RATINGS, REVIEWS, REVIEW_TAGS } from '../lib/salon'
import { Reveal, Section, SourceTag, Stars } from './ui'

/** Real reviewer avatar (their public Google photo), with an initials fallback. */
function Avatar({ src, name, size = 32 }: { src?: string; name: string; size?: number }) {
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
  return (
    <span
      className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-shell-300 text-[0.6rem] font-bold text-plum-500 ring-1 ring-white/10"
      style={{ width: size, height: size }}
    >
      <span className="absolute">{initials}</span>
      {src && (
        <img
          src={src}
          alt={name}
          loading="lazy"
          className="relative h-full w-full object-cover"
          onError={(e) => {
            ;(e.currentTarget as HTMLImageElement).style.display = 'none'
          }}
        />
      )}
    </span>
  )
}

/**
 * Real reviews, quoted word for word, each stamped Google — because "5.0 from 30"
 * is a claim and "here are the words, go and check" is proof. Only the positive,
 * genuine reviews are shown (by the owner's instruction).
 */
export default function Reviews() {
  return (
    <div id="reviews" className="relative overflow-hidden border-y border-white/8 bg-white/[0.015] py-20 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-72 w-[640px] -translate-x-1/2 rounded-full bg-rose-500/10 blur-[120px]" />
      <Section
        eyebrow="What people say"
        title={
          <>
            5.0 stars. <span className="gilt">{RATINGS[0].count} reviews.</span> Not a single one under five.
          </>
        }
        lead="A perfect 5.0 on Google — and the words back it up: a family stranded at Manchester Airport diagnosed within minutes and sent safely home, brakes sorted by an “honest guy… reasonably priced”, a next-morning call-out that “really saved my biscuit”, no hidden costs and a job explained clearly. Every quote below is real, straight from the profile."
        className="!py-0 !pb-10"
      />

      {/* score · what people book us for · the team */}
      <Reveal>
        <div className="mx-auto mb-10 grid max-w-6xl gap-4 px-5 sm:grid-cols-3 sm:px-8">
          {RATINGS.map((r) => (
            <a
              key={r.source}
              href={r.url}
              target="_blank"
              rel="noreferrer noopener"
              className="glass group flex items-center gap-5 rounded-2xl p-6 transition hover:-translate-y-0.5 hover:border-rose-500/40 hover:shadow-petal"
            >
              <span className="h-display gilt text-5xl">{r.score.toFixed(1)}</span>
              <span>
                <Stars size={14} />
                <span className="mt-1.5 block text-sm font-semibold text-plum-900">{r.count} reviews</span>
                <span className="flex items-center gap-1 text-xs text-plum-500 group-hover:text-rose-400">
                  on {r.source} <ExternalLink size={11} />
                </span>
              </span>
            </a>
          ))}
          <div className="glass flex flex-col justify-center rounded-2xl p-6">
            <p className="font-mono text-[0.62rem] font-bold uppercase tracking-widest text-plum-500">What they mention</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {REVIEW_TAGS.slice(0, 5).map((t) => (
                <span key={t.label} className="rounded-md border border-white/8 bg-white/[0.03] px-2 py-1 text-[0.66rem] font-medium text-plum-600">
                  {t.label} <span className="text-champagne-300">×{t.count}</span>
                </span>
              ))}
            </div>
          </div>
          <div className="glass flex flex-col justify-center rounded-2xl p-6">
            <p className="font-mono text-[0.62rem] font-bold uppercase tracking-widest text-plum-500">Also mentioned</p>
            <div className="mt-2 space-y-2">
              {HIGHLIGHTS.map((h) => (
                <p key={h.tag} className="text-xs leading-relaxed text-plum-600">
                  <span className="text-champagne-300">“</span>
                  {h.text}
                  <span className="text-champagne-300">”</span>
                  <span className="mt-0.5 block font-mono text-[0.56rem] uppercase tracking-wider text-plum-400">
                    {h.tag} · 5★ Google review
                  </span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="columns-1 gap-3 sm:columns-2 lg:columns-3 xl:columns-4">
          {REVIEWS.map((r, i) => (
            <motion.figure
              key={`${r.source}-${r.name}-${i}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i, 8) * 0.04, duration: 0.4 }}
              className="glass mb-3 flex break-inside-avoid flex-col rounded-xl p-4"
            >
              <div className="mb-2 flex items-center justify-between">
                <Quote size={13} className="text-rose-400" />
                <Stars n={r.stars} size={9} />
              </div>
              <blockquote className="flex-1 text-[0.84rem] leading-relaxed text-plum-700">&ldquo;{r.text}&rdquo;</blockquote>
              <figcaption className="mt-3 flex items-center gap-2 border-t border-white/8 pt-3">
                <Avatar src={r.avatar} name={r.name} size={26} />
                <div className="min-w-0 flex-1 leading-tight">
                  <span className="block truncate text-xs font-semibold text-plum-800">{r.name}</span>
                  {r.service && (
                    <span className="block truncate text-[0.66rem] text-plum-400">
                      {r.service}
                      {r.localGuide ? ' · Local Guide' : ''}
                    </span>
                  )}
                </div>
                <SourceTag className="shrink-0 !px-1.5 !py-0.5 !text-[0.5rem]">{r.source}</SourceTag>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      <Reveal delay={0.1}>
        <div className="mx-auto mt-6 flex max-w-6xl flex-wrap justify-center gap-3 px-5 sm:px-8">
          {RATINGS.map((r) => (
            <a key={r.source} href={r.url} target="_blank" rel="noreferrer noopener" className="btn-ghost !px-6 !py-3 text-sm">
              Read all {r.count} on {r.source} <ExternalLink size={14} />
            </a>
          ))}
          <span className="hidden text-sm text-plum-500 sm:flex sm:items-center">
            Every review five stars · only the genuine, positive ones are shown
          </span>
        </div>
      </Reveal>
    </div>
  )
}
