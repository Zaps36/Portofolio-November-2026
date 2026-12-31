import { forwardRef } from 'react';
import { motion } from 'framer-motion';

/** Hard-edged poster primitives shared by every item poster. */

export const INK = '#14110F';

export function isExternal(href) {
  return /^https?:\/\//.test(href);
}

/** Hero band at the top of each poster: full-bleed color, halftone, label. */
export function Hero({ bg, fg, label, hint, children, className = '' }) {
  return (
    <section className={`relative overflow-hidden border-b-[3px] border-[#14110F] ${className}`} style={{ background: bg, color: fg }}>
      <div className="halftone-light pointer-events-none absolute inset-0" />
      {(label || hint) && (
        <div className="relative flex items-center justify-between gap-3 px-5 pt-4 font-mono text-[10px] font-bold uppercase tracking-[0.2em] sm:px-7">
          <span>{label}</span>
          {hint && <span className="opacity-70">{hint}</span>}
        </div>
      )}
      <div className="relative">{children}</div>
    </section>
  );
}

/** Rotated rubber-stamp / sticker label. */
export function Stamp({ children, bg = '#F2C14E', fg = INK, rotate = -4, className = '' }) {
  return (
    <span
      className={`inline-block border-[3px] border-[#14110F] px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] shadow-[3px_3px_0_0_#14110F] ${className}`}
      style={{ background: bg, color: fg, transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  );
}

/** Big poster headline block. */
export function PosterHead({ item, theme, isKey }) {
  return (
    <header className="pt-7">
      <div className="flex flex-wrap items-center gap-3">
        <Stamp bg={theme.accent} fg={theme.accentInk ?? INK} rotate={-3}>
          {item.kicker}
        </Stamp>
        {isKey && (
          <Stamp bg={INK} fg={theme.accent} rotate={2}>
            Key object · unlocks next room
          </Stamp>
        )}
      </div>
      <h2 id="drawer-title" className="mt-5 font-display text-[44px] uppercase leading-[0.9] tracking-[0.01em] sm:text-[56px]">
        {item.title}
      </h2>
      {item.period && (
        <p className="mt-3 inline-block bg-[#14110F] px-2 py-1 font-mono text-[11px] font-bold tracking-[0.12em]" style={{ color: theme.paper }}>
          {item.period}
        </p>
      )}
      <p className="mt-5 text-[16px] font-medium leading-relaxed">{item.summary}</p>
    </header>
  );
}

export function Tags({ tags, theme }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <li
          key={t}
          className="border-2 border-[#14110F] px-1.5 py-0.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.06em]"
          style={{ background: theme?.tag ?? 'transparent' }}
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

export function Links({ links, theme }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-2">
      {links.map((l) => (
        <li key={l.href + l.label}>
          <a
            href={l.href}
            target={isExternal(l.href) ? '_blank' : undefined}
            rel={isExternal(l.href) ? 'noopener noreferrer' : undefined}
            className="inline-block border-2 border-[#14110F] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.08em] shadow-[3px_3px_0_0_#14110F] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
            style={{ background: theme?.accent ?? '#F2C14E', color: theme?.accentInk ?? INK }}
          >
            {l.label} ↗
          </a>
        </li>
      ))}
    </ul>
  );
}

/** One entry row: giant index number + content. */
export const EntryRow = forwardRef(function EntryRow({ entry, index, theme, active, onClick }, ref) {
  return (
    <motion.li
      ref={ref}
      layout="position"
      onClick={onClick}
      className={`grid cursor-default grid-cols-[3.2rem_1fr] gap-4 border-b-[3px] border-[#14110F] py-5 transition-colors sm:grid-cols-[4rem_1fr] ${onClick ? 'cursor-pointer' : ''}`}
      style={{ background: active ? theme.highlight : 'transparent' }}
    >
      <span className="pl-1 font-display text-[40px] leading-[0.85] sm:text-[48px]" style={{ color: active ? INK : theme.number ?? INK }}>
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="pr-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <h3 className="text-[16.5px] font-extrabold leading-snug tracking-tight">{entry.title}</h3>
          {entry.period && <span className="font-mono text-[11px] font-bold">{entry.period}</span>}
        </div>
        {entry.org && <p className="mt-0.5 text-[13px] font-semibold opacity-70">{entry.org}</p>}
        {entry.description && <p className="mt-2 text-[14.5px] leading-relaxed">{entry.description}</p>}
        {entry.tags?.length > 0 && <Tags tags={entry.tags} theme={theme} />}
        {entry.links?.length > 0 && <Links links={entry.links} theme={theme} />}
      </div>
    </motion.li>
  );
});

export function EntryList({ entries, theme, activeIndex = -1, onSelect, refs, title = 'The details' }) {
  if (!entries?.length) return null;
  return (
    <section className="mt-10">
      <p className="border-b-[3px] border-[#14110F] pb-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em]">{title}</p>
      <ol>
        {entries.map((e, i) => (
          <EntryRow
            key={`${e.title}-${i}`}
            ref={refs ? (el) => (refs.current[i] = el) : undefined}
            entry={e}
            index={i}
            theme={theme}
            active={i === activeIndex}
            onClick={onSelect ? () => onSelect(i) : undefined}
          />
        ))}
      </ol>
    </section>
  );
}

/** Scroll an entry row into view inside the drawer. */
export function scrollToRef(refs, i) {
  const el = refs.current[i];
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/** Pull the first headline number from a sentence: "38%", "48 KB", "1.2k", "2,000+". */
export function extractMetric(text = '') {
  const m = text.match(/[-+−]?\d[\d.,]*\s?(%|KB|k\+?|\+)|\b\d[\d,]*\+/i);
  return m ? m[0].replace(/\s/g, '') : null;
}
