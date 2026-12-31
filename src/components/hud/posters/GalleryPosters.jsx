import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EntryList, Hero, Links, PosterHead, Tags, extractMetric, scrollToRef } from './shared';

/* ===================================================================== */
/* TROPHY CABINET: tap a trophy, it spins and throws paper confetti.     */
/* ===================================================================== */

function AwardIcon({ kind, color }) {
  const s = { fill: color, stroke: '#14110F', strokeWidth: 3, strokeLinejoin: 'round' };
  if (kind === 1)
    return (
      <svg viewBox="0 0 60 70" className="h-full w-full">
        <path d="M22 4 L30 26 L38 4" fill="none" stroke="#9A031E" strokeWidth="7" />
        <circle cx="30" cy="42" r="20" {...s} />
        <circle cx="30" cy="42" r="11" fill="none" stroke="#14110F" strokeWidth="2.5" />
      </svg>
    );
  if (kind === 2)
    return (
      <svg viewBox="0 0 60 70" className="h-full w-full">
        <path d="M30 4 L37 22 L56 23 L41 35 L46 54 L30 43 L14 54 L19 35 L4 23 L23 22 Z" {...s} />
        <rect x="16" y="58" width="28" height="9" {...s} />
      </svg>
    );
  if (kind === 3)
    return (
      <svg viewBox="0 0 60 70" className="h-full w-full">
        <rect x="8" y="8" width="44" height="54" {...s} fill="#6B4F3F" />
        <rect x="15" y="16" width="30" height="20" {...s} />
        <rect x="15" y="42" width="30" height="4" fill="#14110F" />
        <rect x="15" y="50" width="20" height="4" fill="#14110F" />
      </svg>
    );
  return (
    <svg viewBox="0 0 60 70" className="h-full w-full">
      <path d="M12 6 H48 V22 Q48 40 30 42 Q12 40 12 22 Z" {...s} />
      <path d="M12 12 Q2 12 4 22 Q6 30 14 30 M48 12 Q58 12 56 22 Q54 30 46 30" fill="none" stroke="#14110F" strokeWidth="3" />
      <rect x="26" y="42" width="8" height="12" {...s} />
      <rect x="16" y="54" width="28" height="10" {...s} />
    </svg>
  );
}

const CONFETTI = ['#D4AF37', '#F2E9E4', '#E07A5F', '#84A59D', '#FFF8E6'];

export function TrophyPoster({ item, theme, isKey }) {
  const [active, setActive] = useState(0);
  const [burst, setBurst] = useState(0);
  const refs = useRef([]);
  const pick = (i) => {
    setActive(i);
    setBurst((b) => b + 1);
    scrollToRef(refs, i);
  };
  const e = item.entries[active];
  return (
    <>
      <Hero bg={theme.hero} fg={theme.heroInk} label="Display cabinet" hint="Tap a trophy">
        <div className="px-5 pb-6 pt-4 sm:px-7">
          <div className="relative border-[6px] border-[#523B2F] bg-[#2E2E4D] p-3 shadow-[6px_6px_0_0_#14110F]">
            <div className="grid grid-cols-4 items-end gap-2 border-b-[6px] border-[#D4AF37] pb-1">
              {item.entries.map((x, i) => (
                <motion.button
                  key={x.title}
                  type="button"
                  onClick={() => pick(i)}
                  aria-pressed={active === i}
                  aria-label={x.title}
                  className="relative mx-auto h-[86px] w-[64px]"
                  animate={active === i ? { rotateY: [0, 360], y: [0, -14, 0] } : { rotateY: 0, y: 0 }}
                  transition={{ duration: 0.8, ease: 'easeInOut' }}
                  whileHover={{ y: -6 }}
                  style={{ transformPerspective: 500 }}
                >
                  <AwardIcon kind={i % 4} color={active === i ? '#F2C14E' : '#D4AF37'} />
                </motion.button>
              ))}
            </div>
            {/* glass glare */}
            <div className="pointer-events-none absolute inset-3 bg-[linear-gradient(115deg,transparent_30%,rgba(255,255,255,0.12)_31%,rgba(255,255,255,0.12)_38%,transparent_39%)]" />
            {/* paper confetti */}
            <AnimatePresence>
              {Array.from({ length: 14 }, (_, k) => (
                <motion.span
                  key={`${burst}-${k}`}
                  className="pointer-events-none absolute h-2.5 w-1.5 border border-[#14110F]"
                  style={{ left: `${(active + 0.5) * 25}%`, top: '35%', background: CONFETTI[k % CONFETTI.length] }}
                  initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
                  animate={{ x: (k - 7) * 14 + ((k * 13) % 9), y: [0, -70 - (k % 4) * 12, 60], opacity: [1, 1, 0], rotate: k * 70 }}
                  transition={{ duration: 1.1, ease: 'easeOut' }}
                />
              ))}
            </AnimatePresence>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ y: 12, opacity: 0, rotate: 0 }}
              animate={{ y: 0, opacity: 1, rotate: 1.5 }}
              exit={{ y: -8, opacity: 0 }}
              className="mt-4 border-[3px] border-[#14110F] bg-[#D4AF37] p-3 text-[#14110F] shadow-[4px_4px_0_0_#14110F]"
            >
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
                {e.period} · {e.org}
              </p>
              <p className="mt-1 font-display text-[22px] uppercase leading-[0.95]">{e.title}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </Hero>
      <div className="px-5 pb-14 sm:px-7">
        <PosterHead item={item} theme={theme} isKey={isKey} />
        <EntryList entries={item.entries} theme={theme} activeIndex={active} onSelect={pick} refs={refs} title="On display" />
      </div>
    </>
  );
}

/* ===================================================================== */
/* PROJECTOR: a click-clack slide carousel of case studies.              */
/* ===================================================================== */

export function ProjectorPoster({ item, theme, isKey }) {
  const slides = item.entries;
  const [[i, dir], setSlide] = useState([0, 1]);
  const [flash, setFlash] = useState(0);
  const go = (next) => {
    const n = (next + slides.length) % slides.length;
    setSlide([n, next > i ? 1 : -1]);
    setFlash((f) => f + 1);
  };
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(i + 1);
      if (e.key === 'ArrowLeft') go(i - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  const s = slides[i];
  const metric = extractMetric(s.description);

  return (
    <>
      <Hero bg={theme.hero} fg={theme.heroInk} label={`Slide ${String(i + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`} hint="← → keys work">
        <div className="px-5 pb-6 pt-4 sm:px-7">
          <div className="relative overflow-hidden border-[3px] border-[#14110F] bg-[#FAF7F2] text-[#14110F] shadow-[6px_6px_0_0_#14110F]">
            <AnimatePresence mode="popLayout" custom={dir} initial={false}>
              <motion.article
                key={i}
                custom={dir}
                initial={{ x: `${dir * 100}%` }}
                animate={{ x: 0 }}
                exit={{ x: `${-dir * 100}%` }}
                transition={{ duration: 0.38, ease: [0.65, 0, 0.35, 1] }}
                className="min-h-[300px] p-4"
              >
                <div className="flex items-center justify-between bg-[#22223B] px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#F2E9E4]">
                  <span>Case study {String(i + 1).padStart(2, '0')}</span>
                  <span>{s.period}</span>
                </div>
                <div className="mt-3 grid grid-cols-[1fr_auto] items-end gap-3">
                  <div>
                    <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.1em] opacity-70">{s.org}</p>
                    <h3 className="mt-1 font-display text-[30px] uppercase leading-[0.92]">{s.title}</h3>
                  </div>
                  {metric && (
                    <motion.div initial={{ scale: 0.6, rotate: -12 }} animate={{ scale: 1, rotate: -6 }} transition={{ delay: 0.25, type: 'spring', stiffness: 300 }} className="border-[3px] border-[#14110F] bg-[#D4AF37] px-2 py-1 text-center shadow-[3px_3px_0_0_#14110F]">
                      <span className="block font-display text-[34px] leading-none">{metric}</span>
                    </motion.div>
                  )}
                </div>
                <p className="mt-3 text-[13.5px] font-medium leading-snug">{s.description}</p>
                {s.tags?.length > 0 && <Tags tags={s.tags} theme={{ tag: '#F2E9E4' }} />}
                {s.links?.length > 0 && <Links links={s.links} theme={{ accent: '#D4AF37' }} />}
              </motion.article>
            </AnimatePresence>
            {/* projector flash between slides */}
            <AnimatePresence>
              <motion.div key={flash} className="pointer-events-none absolute inset-0 bg-[#FFF4D6]" initial={{ opacity: flash ? 0.85 : 0 }} animate={{ opacity: 0 }} transition={{ duration: 0.35 }} />
            </AnimatePresence>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div className="flex gap-2">
              <button type="button" onClick={() => go(i - 1)} aria-label="Previous slide" className="border-[3px] border-[#14110F] bg-[#F2E9E4] px-3 py-1.5 font-display text-lg leading-none text-[#14110F] shadow-[3px_3px_0_0_#14110F] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">
                ←
              </button>
              <button type="button" onClick={() => go(i + 1)} aria-label="Next slide" className="border-[3px] border-[#14110F] bg-[#D4AF37] px-3 py-1.5 font-display text-lg leading-none text-[#14110F] shadow-[3px_3px_0_0_#14110F] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">
                →
              </button>
            </div>
            <div className="flex gap-1.5">
              {slides.map((_, k) => (
                <button key={k} type="button" aria-label={`Slide ${k + 1}`} onClick={() => go(k)} className={`h-3 w-3 border-2 border-[#14110F] ${k === i ? 'bg-[#D4AF37]' : 'bg-transparent'}`} />
              ))}
            </div>
          </div>
        </div>
      </Hero>
      <div className="px-5 pb-14 sm:px-7">
        <PosterHead item={item} theme={theme} isKey={isKey} />
        <EntryList entries={slides} theme={theme} activeIndex={i} onSelect={(k) => go(k)} title="All case studies" />
      </div>
    </>
  );
}

/* ===================================================================== */
/* TIMELINE: scrub through the years with a slider.                     */
/* ===================================================================== */

export function TimelinePoster({ item, theme, isKey }) {
  const roles = item.entries;
  const [i, setI] = useState(roles.length - 1);
  const refs = useRef([]);
  const r = roles[i];
  const year = String(r.period ?? '').slice(0, 4);
  return (
    <>
      <Hero bg={theme.hero} fg={theme.heroInk} label="Scrub the timeline" hint={`${roles.length} roles`}>
        <div className="px-5 pb-6 pt-2 sm:px-7">
          <div className="relative h-[150px] overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.p
                key={year + i}
                className="absolute inset-x-0 bottom-0 select-none font-display leading-[0.8] text-[#D4AF37]"
                style={{ fontSize: 'clamp(7rem, 30vw, 10rem)' }}
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -80, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                {year}
              </motion.p>
            </AnimatePresence>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.22 }} className="mt-2">
              <p className="font-display text-[28px] uppercase leading-[0.95]">{r.title}</p>
              <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-[0.1em] opacity-80">{r.org}</p>
            </motion.div>
          </AnimatePresence>
          <div className="relative mt-5">
            <div className="absolute left-0 right-0 top-1/2 h-[4px] -translate-y-1/2 bg-[#D4AF37]" />
            <div className="relative flex justify-between">
              {roles.map((x, k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => {
                    setI(k);
                    scrollToRef(refs, k);
                  }}
                  className={`relative z-10 h-6 w-6 border-[3px] border-[#14110F] transition-colors ${k <= i ? 'bg-[#D4AF37]' : 'bg-[#22223B]'}`}
                  aria-label={`${x.period}: ${x.title}`}
                />
              ))}
            </div>
            <input
              type="range"
              min={0}
              max={roles.length - 1}
              step={1}
              value={i}
              onChange={(e) => setI(Number(e.target.value))}
              aria-label="Timeline year"
              className="absolute inset-0 z-20 h-6 w-full cursor-ew-resize opacity-0"
            />
          </div>
          <div className="mt-2 flex justify-between font-mono text-[10px] font-bold">
            {roles.map((x, k) => (
              <span key={k}>{String(x.period ?? '').slice(0, 4)}</span>
            ))}
          </div>
        </div>
      </Hero>
      <div className="px-5 pb-14 sm:px-7">
        <PosterHead item={item} theme={theme} isKey={isKey} />
        <EntryList entries={roles} theme={theme} activeIndex={i} onSelect={setI} refs={refs} title="Every role" />
      </div>
    </>
  );
}
