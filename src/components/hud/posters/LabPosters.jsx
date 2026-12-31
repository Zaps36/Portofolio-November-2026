import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EntryList, Hero, Links, PosterHead, Tags, scrollToRef } from './shared';

/* ===================================================================== */
/* WHITEBOARD: step through the process; the marker draws the path.      */
/* ===================================================================== */

export function WhiteboardPoster({ item, theme, isKey }) {
  const steps = item.entries;
  const [step, setStep] = useState(0);
  const refs = useRef([]);
  const go = (i) => {
    setStep(i);
    scrollToRef(refs, i);
  };
  const n = steps.length;
  // node positions on a 300x150 board, laid out as a loop
  const nodes = steps.map((_, i) => {
    const t = n > 1 ? i / (n - 1) : 0;
    return { x: 30 + t * 240, y: i % 2 ? 108 : 42 };
  });
  const d = nodes.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' ');
  const cur = steps[step];

  return (
    <>
      <Hero bg={theme.hero} fg={theme.heroInk} label="Whiteboard" hint={`Step ${step + 1} / ${n}`}>
        <div className="px-5 pb-6 pt-4 sm:px-7">
          <div className="border-[6px] border-[#AEB8B6] bg-[#FBFCFB] text-[#14110F] shadow-[6px_6px_0_0_#14110F]">
            <svg viewBox="0 0 300 150" className="block w-full">
              <path d={d} fill="none" stroke="#14110F" strokeOpacity="0.12" strokeWidth="3" strokeDasharray="4 5" />
              <motion.path
                d={d}
                fill="none"
                stroke="#3D5A80"
                strokeWidth="3.5"
                strokeLinecap="round"
                initial={false}
                animate={{ pathLength: n > 1 ? step / (n - 1) : 1 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
              />
              {/* the loop back that matters */}
              {step === n - 1 && n > 2 && (
                <motion.path
                  d={`M${nodes[n - 1].x} ${nodes[n - 1].y + 14} Q${150} 168 ${nodes[1].x} ${nodes[1].y + 14}`}
                  fill="none"
                  stroke="#C8553D"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                />
              )}
              {nodes.map((p, i) => (
                <g key={i} onClick={() => go(i)} className="cursor-pointer">
                  <motion.rect
                    x={p.x - 26}
                    y={p.y - 14}
                    width="52"
                    height="28"
                    fill={i <= step ? '#F2C14E' : '#FBFCFB'}
                    stroke="#14110F"
                    strokeWidth="2.5"
                    animate={{ scale: i === step ? 1.12 : 1 }}
                    style={{ transformOrigin: `${p.x}px ${p.y}px` }}
                  />
                  <text x={p.x} y={p.y + 4} textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="12" fill="#14110F">
                    {steps[i].title.replace(/^\d+\s*·\s*/, '').toUpperCase().slice(0, 10)}
                  </text>
                </g>
              ))}
            </svg>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="mt-4 border-[3px] border-[#14110F] bg-[#F2E3A6] p-3 text-[#14110F] shadow-[4px_4px_0_0_#14110F] [transform:rotate(-1deg)]"
            >
              <p className="font-display text-[22px] uppercase leading-none">{cur.title}</p>
              <p className="mt-1.5 text-[13.5px] font-medium leading-snug">{cur.description}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-4 flex gap-2">
            <button type="button" onClick={() => go(Math.max(step - 1, 0))} disabled={step === 0} className="border-[3px] border-[#14110F] bg-[#FBFCFB] px-3 py-1.5 font-mono text-[11px] font-bold uppercase text-[#14110F] shadow-[3px_3px_0_0_#14110F] disabled:opacity-40">
              ← Back
            </button>
            <button type="button" onClick={() => go((step + 1) % n)} className="border-[3px] border-[#14110F] bg-[#F2C14E] px-3 py-1.5 font-mono text-[11px] font-bold uppercase text-[#14110F] shadow-[3px_3px_0_0_#14110F]">
              {step === n - 1 ? 'Iterate again ↺' : 'Next step →'}
            </button>
          </div>
        </div>
      </Hero>
      <div className="px-5 pb-14 sm:px-7">
        <PosterHead item={item} theme={theme} isKey={isKey} />
        <EntryList entries={steps} theme={theme} activeIndex={step} onSelect={go} refs={refs} title="The full loop" />
      </div>
    </>
  );
}

/* ===================================================================== */
/* DUAL MONITOR: pick a build on the left screen, watch it compile.      */
/* ===================================================================== */

export function DualMonitorPoster({ item, theme, isKey }) {
  const [sel, setSel] = useState(0);
  const [building, setBuilding] = useState(true);
  useEffect(() => {
    setBuilding(true);
    const t = setTimeout(() => setBuilding(false), 750);
    return () => clearTimeout(t);
  }, [sel]);
  const e = item.entries[sel];

  const screen = 'border-[3px] border-[#14110F] bg-[#2B3A4A] p-1.5 shadow-[5px_5px_0_0_#14110F]';
  return (
    <>
      <Hero bg={theme.hero} fg={theme.heroInk} label="Workstation" hint="Pick a build">
        <div className="grid gap-3 px-5 pb-6 pt-4 sm:grid-cols-[0.9fr_1.1fr] sm:px-7">
          <div className={screen}>
            <div className="h-full bg-[#1F2A36] p-2 font-mono text-[11px]">
              <p className="mb-2 text-[#84A59D]">~/projects $ ls</p>
              {item.entries.map((x, i) => (
                <button
                  key={x.title}
                  type="button"
                  onClick={() => setSel(i)}
                  className={`mb-1 block w-full border-2 px-2 py-1.5 text-left font-bold transition-colors ${sel === i ? 'border-[#F2C14E] bg-[#F2C14E] text-[#14110F]' : 'border-[#3D5A80] text-[#CFE0DC] hover:border-[#84A59D]'}`}
                >
                  <span className="block text-[9.5px] opacity-75">{x.period}</span>
                  <span className="line-clamp-1">{x.title}</span>
                </button>
              ))}
            </div>
          </div>
          <div className={screen}>
            <div className="relative min-h-[220px] bg-[#F4F7F6] p-3 text-[#14110F]">
              <AnimatePresence mode="wait">
                {building ? (
                  <motion.div key="build" className="absolute inset-0 flex flex-col justify-center gap-2 bg-[#1F2A36] p-4 font-mono text-[11px] text-[#CFE0DC]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <p>$ npm run build</p>
                    <div className="h-3 border-2 border-[#84A59D]">
                      <motion.div className="h-full bg-[#F2C14E]" initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 0.7, ease: 'easeInOut' }} />
                    </div>
                    <p className="text-[#84A59D]">bundling {e.tags?.slice(0, 2).join(' + ')}…</p>
                  </motion.div>
                ) : (
                  <motion.div key={sel} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#3D5A80]">{e.org}</p>
                    <p className="mt-1 font-display text-[24px] uppercase leading-[0.95]">{e.title}</p>
                    <p className="mt-2 text-[13px] leading-snug">{e.description}</p>
                    {e.tags?.length > 0 && <Tags tags={e.tags} theme={{ tag: '#B5D6C7' }} />}
                    {e.links?.length > 0 && <Links links={e.links} theme={{ accent: '#F2C14E' }} />}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Hero>
      <div className="px-5 pb-14 sm:px-7">
        <PosterHead item={item} theme={theme} isKey={isKey} />
        <EntryList entries={item.entries} theme={theme} activeIndex={sel} onSelect={setSel} title="Build log" />
      </div>
    </>
  );
}

/* ===================================================================== */
/* TOOLBOX: pull out a drawer to reveal the tools inside.                */
/* ===================================================================== */

const DRAWER_COLORS = ['#3D5A80', '#84A59D', '#C8553D', '#E8C07D'];

export function ToolboxPoster({ item, theme, isKey }) {
  const [open, setOpen] = useState(0);
  const toolCount = item.entries.reduce((s, e) => s + (e.tags?.length ?? 0), 0);
  return (
    <>
      <Hero bg={theme.hero} fg={theme.heroInk} label="Tool chest" hint={`${toolCount} tools`}>
        <div className="px-5 pb-6 pt-4 sm:px-7">
          <div className="border-[3px] border-[#14110F] bg-[#2B3A4A] p-2 shadow-[6px_6px_0_0_#14110F]">
            {item.entries.map((e, i) => {
              const isOpen = open === i;
              const color = DRAWER_COLORS[i % DRAWER_COLORS.length];
              const light = color === '#E8C07D' || color === '#84A59D';
              return (
                <div key={e.title} className="mb-2 last:mb-0">
                  <motion.button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between border-[3px] border-[#14110F] px-3 py-2.5 text-left"
                    style={{ background: color, color: light ? '#14110F' : '#F4F7F6' }}
                    animate={{ x: isOpen ? 14 : 0 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                  >
                    <span className="font-display text-[20px] uppercase leading-none tracking-wide">{e.title}</span>
                    <span className="flex items-center gap-2 font-mono text-[10px] font-bold">
                      {e.tags?.length ?? 0} TOOLS
                      <span className="inline-block h-2 w-10 border-2 border-current" />
                    </span>
                  </motion.button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="ml-[14px] overflow-hidden border-x-[3px] border-b-[3px] border-[#14110F] bg-[#E3D7BF] text-[#14110F]"
                      >
                        <div className="p-3">
                          <p className="text-[13px] font-semibold">{e.description}</p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {e.tags?.map((t, k) => (
                              <motion.span
                                key={t}
                                initial={{ y: -14, opacity: 0, rotate: 0 }}
                                animate={{ y: 0, opacity: 1, rotate: [-3, 2, -2, 3][k % 4] }}
                                transition={{ delay: 0.05 * k, type: 'spring', stiffness: 500, damping: 18 }}
                                whileHover={{ rotate: 0, scale: 1.08 }}
                                className="border-[3px] border-[#14110F] bg-[#FBFCFB] px-2 py-1 font-mono text-[11px] font-bold uppercase shadow-[2px_2px_0_0_#14110F]"
                              >
                                {t}
                              </motion.span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </Hero>
      <div className="px-5 pb-14 sm:px-7">
        <PosterHead item={item} theme={theme} isKey={isKey} />
        <p className="mt-8 border-t-[3px] border-[#14110F] pt-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em]">
          Every drawer above holds the full list. Open them all.
        </p>
      </div>
    </>
  );
}
