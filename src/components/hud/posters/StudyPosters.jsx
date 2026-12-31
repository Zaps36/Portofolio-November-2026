import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EntryList, Hero, PosterHead, scrollToRef } from './shared';

/* ===================================================================== */
/* BOOKSHELF: pull a book off the shelf to open that chapter.            */
/* ===================================================================== */

const SPINES = ['#BC6C25', '#3D405B', '#E9C9A6', '#6B705C', '#D9A441', '#A44A3F', '#F2E8CF'];

export function BookshelfPoster({ item, theme, isKey }) {
  const [active, setActive] = useState(0);
  const refs = useRef([]);
  const pick = (i) => {
    setActive(i);
    scrollToRef(refs, i);
  };
  return (
    <>
      <Hero bg={theme.hero} fg={theme.heroInk} label="Pull a book" hint={`${item.entries.length} volumes`}>
        <div className="px-5 pb-0 pt-6 sm:px-7">
          <div className="flex items-end gap-1.5 overflow-x-auto pb-0">
            {item.entries.map((e, i) => {
              const h = 150 + ((i * 37) % 3) * 18;
              const color = SPINES[i % SPINES.length];
              const light = ['#E9C9A6', '#F2E8CF', '#D9A441'].includes(color);
              return (
                <motion.button
                  key={e.title}
                  type="button"
                  onClick={() => pick(i)}
                  aria-pressed={active === i}
                  className="relative flex w-[58px] shrink-0 flex-col items-center justify-between border-[3px] border-[#14110F] py-3"
                  style={{ height: h, background: color, color: light ? '#14110F' : '#FFF1DE', rotate: i === item.entries.length - 1 ? 4 : 0 }}
                  animate={{ y: active === i ? -26 : 0 }}
                  whileHover={{ y: active === i ? -26 : -8 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                >
                  <span className="font-mono text-[10px] font-bold">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-display text-[15px] uppercase leading-none tracking-wide [writing-mode:vertical-rl] [transform:rotate(180deg)]">
                    {e.title.length > 26 ? `${e.title.slice(0, 24)}…` : e.title}
                  </span>
                  <span className="h-1.5 w-8 bg-current opacity-60" />
                  {active === i && (
                    <motion.span layoutId="bookmark" className="absolute -top-[3px] right-2 h-9 w-3 bg-[#A44A3F] [clip-path:polygon(0_0,100%_0,100%_100%,50%_78%,0_100%)]" />
                  )}
                </motion.button>
              );
            })}
            {/* a tidy lean of filler books */}
            {[120, 138, 112].map((h, i) => (
              <span key={h} className="w-6 shrink-0 border-[3px] border-[#14110F]" style={{ height: h, background: SPINES[(i + 3) % SPINES.length] }} />
            ))}
          </div>
        </div>
        <div className="h-4 border-t-[3px] border-[#14110F] bg-[#6B4A2F]" />
      </Hero>
      <div className="px-5 pb-14 sm:px-7">
        <PosterHead item={item} theme={theme} isKey={isKey} />
        <EntryList entries={item.entries} theme={theme} activeIndex={active} onSelect={pick} refs={refs} title="Chapters on the shelf" />
      </div>
    </>
  );
}

/* ===================================================================== */
/* LAPTOP: a retro terminal. Click a command and watch it type out.      */
/* ===================================================================== */

const slug = (s) =>
  s
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .slice(0, 2)
    .join('-');

function TypeLine({ text, speed = 14, onDone, className }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(0);
    const id = setInterval(() => {
      setN((v) => {
        if (v >= text.length) {
          clearInterval(id);
          onDone?.();
          return v;
        }
        return v + 2;
      });
    }, speed);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);
  return <p className={className}>{text.slice(0, n)}</p>;
}

export function LaptopPoster({ item, theme, isKey }) {
  const [log, setLog] = useState([{ kind: 'sys', text: 'JOURNEY-OS v1.0 — READY.' }, { kind: 'sys', text: 'Type a command below, or pick one.' }]);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState('');
  const screenRef = useRef(null);

  useEffect(() => {
    screenRef.current?.scrollTo({ top: screenRef.current.scrollHeight, behavior: 'smooth' });
  }, [log]);

  const commands = item.entries.map((e) => ({ cmd: `open ${slug(e.title)}`, entry: e }));

  const run = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd || busy) return;
    const match = commands.find((c) => c.cmd === cmd || c.cmd.endsWith(cmd));
    const lines = [{ kind: 'cmd', text: `> ${cmd}` }];
    if (cmd === 'help' || cmd === 'ls') {
      lines.push({ kind: 'out', text: commands.map((c) => c.cmd).join('   ') });
    } else if (cmd === 'clear') {
      setLog([]);
      setInput('');
      return;
    } else if (match) {
      const e = match.entry;
      lines.push({ kind: 'title', text: `${e.title} [${e.period ?? ''}]` });
      if (e.description) lines.push({ kind: 'out', text: e.description });
    } else {
      lines.push({ kind: 'err', text: `command not found: ${cmd} — try "help"` });
    }
    setBusy(true);
    setLog((l) => [...l, ...lines.map((x) => ({ ...x, fresh: true }))]);
    setInput('');
  };

  const colors = { sys: 'text-[#A7C4A0]', cmd: 'text-[#FFF1DE]', title: 'text-[#F2C14E] font-bold', out: 'text-[#E9C46A]/90', err: 'text-[#E07A5F]' };

  return (
    <>
      <Hero bg={theme.hero} fg={theme.heroInk} label="Terminal" hint="try: help">
        <div className="px-5 pb-6 pt-4 sm:px-7">
          <div className="border-[3px] border-[#14110F] bg-[#D9D0C1] p-2.5 shadow-[6px_6px_0_0_#14110F]">
            <div ref={screenRef} className="h-[210px] overflow-y-auto bg-[#1C2420] p-3 font-mono text-[12px] leading-relaxed">
              {log.map((l, i) =>
                l.fresh ? (
                  <TypeLine key={i} text={l.text} className={colors[l.kind]} onDone={i === log.length - 1 ? () => setBusy(false) : undefined} />
                ) : (
                  <p key={i} className={colors[l.kind]}>
                    {l.text}
                  </p>
                ),
              )}
              <form
                className="mt-1 flex items-center gap-2 text-[#FFF1DE]"
                onSubmit={(e) => {
                  e.preventDefault();
                  run(input);
                }}
              >
                <span>&gt;</span>
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  aria-label="Terminal command"
                  className="min-w-0 flex-1 bg-transparent text-[#FFF1DE] caret-[#F2C14E] outline-none"
                  spellCheck={false}
                  autoComplete="off"
                />
                <motion.span className="h-3.5 w-2 bg-[#F2C14E]" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity }} />
              </form>
            </div>
            <div className="mt-2 flex justify-between px-1 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-[#5b5346]">
              <span>ThinkPad · 2016</span>
              <span className="inline-block h-2 w-2 rounded-full bg-[#BC6C25]" />
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {commands.map((c) => (
              <button
                key={c.cmd}
                type="button"
                disabled={busy}
                onClick={() => run(c.cmd)}
                className="border-2 border-[#14110F] bg-[#F2C14E] px-2 py-1 font-mono text-[11px] font-bold text-[#14110F] shadow-[3px_3px_0_0_#14110F] transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-none disabled:opacity-50"
              >
                &gt; {c.cmd}
              </button>
            ))}
          </div>
        </div>
      </Hero>
      <div className="px-5 pb-14 sm:px-7">
        <PosterHead item={item} theme={theme} isKey={isKey} />
        <EntryList entries={item.entries} theme={theme} title="Commit history" />
      </div>
    </>
  );
}

/* ===================================================================== */
/* PINBOARD: drag the pinned cards around the cork board.                */
/* ===================================================================== */

const CARD_COLORS = ['#FFF8EC', '#F2C14E', '#E9C9A6', '#A7C4A0', '#F6D186', '#FFFFFF'];

export function PinboardPoster({ item, theme, isKey }) {
  const boardRef = useRef(null);
  const [order, setOrder] = useState(item.entries.map((_, i) => i));
  const [active, setActive] = useState(-1);
  const refs = useRef([]);

  const lift = (i) => {
    setOrder((o) => [...o.filter((x) => x !== i), i]);
    setActive(i);
  };

  return (
    <>
      <Hero bg={theme.hero} fg={theme.heroInk} label="Cork board" hint="Drag the cards">
        <div className="px-5 pb-6 pt-4 sm:px-7">
          <div ref={boardRef} className="relative h-[290px] border-[6px] border-[#6B4A2F] bg-[#C99D6E] shadow-[6px_6px_0_0_#14110F]" style={{ backgroundImage: 'radial-gradient(#8C6239 1px, transparent 1.4px)', backgroundSize: '7px 7px' }}>
            {item.entries.map((e, i) => {
              const col = i % 2;
              const row = Math.floor(i / 2);
              const rot = [-5, 4, 3, -6, 2, -3][i % 6];
              return (
                <motion.div
                  key={e.title}
                  drag
                  dragConstraints={boardRef}
                  dragElastic={0.1}
                  dragMomentum={false}
                  onPointerDown={() => lift(i)}
                  onDoubleClick={() => scrollToRef(refs, i)}
                  whileDrag={{ scale: 1.06, rotate: 0, boxShadow: '10px 10px 0 0 #14110F' }}
                  className="absolute w-[46%] cursor-grab touch-none border-[3px] border-[#14110F] p-2.5 text-[#14110F] shadow-[4px_4px_0_0_#14110F] active:cursor-grabbing"
                  style={{ left: `${3 + col * 50}%`, top: 12 + row * 92, rotate: rot, background: CARD_COLORS[i % CARD_COLORS.length], zIndex: order.indexOf(i) + 1 }}
                >
                  <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-[#14110F] bg-[#A44A3F]" />
                  <p className="font-mono text-[9.5px] font-bold">{e.period}</p>
                  <p className="mt-0.5 font-display text-[16px] uppercase leading-[0.95]">{e.title}</p>
                  <p className="mt-1 line-clamp-1 text-[11px] font-semibold opacity-75">{e.org}</p>
                </motion.div>
              );
            })}
          </div>
          <p className="mt-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] opacity-80">Double-click a card to jump to its details</p>
        </div>
      </Hero>
      <div className="px-5 pb-14 sm:px-7">
        <PosterHead item={item} theme={theme} isKey={isKey} />
        <AnimatePresence>
          <EntryList entries={item.entries} theme={theme} activeIndex={active} refs={refs} title="Pinned & certified" />
        </AnimatePresence>
      </div>
    </>
  );
}
