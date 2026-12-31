import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Hero, PosterHead, Stamp, Tags, isExternal } from './shared';

/* ===================================================================== */
/* LOUNGE SET: flip the coaster cards to read each principle.            */
/* ===================================================================== */

const CARD_BG = ['#E07A5F', '#F6D186', '#A8DADC', '#EDF6F9'];

export function LoungePoster({ item, theme, isKey }) {
  const [flipped, setFlipped] = useState(() => new Set());
  const toggle = (i) =>
    setFlipped((s) => {
      const n = new Set(s);
      n.has(i) ? n.delete(i) : n.add(i);
      return n;
    });
  const all = flipped.size === item.entries.length;
  return (
    <>
      <Hero bg={theme.hero} fg={theme.heroInk} label="Pull up a chair" hint="Flip the cards">
        <div className="px-5 pb-6 pt-4 sm:px-7">
          <div className="grid grid-cols-2 gap-3">
            {item.entries.map((e, i) => {
              const isFlipped = flipped.has(i);
              return (
                <button key={e.title} type="button" onClick={() => toggle(i)} aria-pressed={isFlipped} className="relative h-[176px] text-left [perspective:900px]">
                  <motion.div className="absolute inset-0 [transform-style:preserve-3d]" animate={{ rotateY: isFlipped ? 180 : 0 }} transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}>
                    <div
                      className="absolute inset-0 flex flex-col justify-between border-[3px] border-[#14110F] p-3 text-[#14110F] shadow-[4px_4px_0_0_#14110F] [backface-visibility:hidden]"
                      style={{ background: CARD_BG[i % CARD_BG.length] }}
                    >
                      <span className="font-display text-[46px] leading-[0.8]">{String(i + 1).padStart(2, '0')}</span>
                      <span className="font-display text-[19px] uppercase leading-[0.95]">{e.title}</span>
                      <span className="font-mono text-[9px] font-bold uppercase tracking-[0.16em]">Tap to flip ↻</span>
                    </div>
                    <div className="absolute inset-0 flex flex-col overflow-hidden border-[3px] border-[#14110F] bg-[#1D3557] p-3 text-[#EDF6F9] shadow-[4px_4px_0_0_#14110F] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                      <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#F6D186]">{e.period ?? `Principle ${i + 1}`}</span>
                      <span className="mt-1.5 text-[12.5px] font-medium leading-snug">{e.description}</span>
                    </div>
                  </motion.div>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => setFlipped(all ? new Set() : new Set(item.entries.map((_, k) => k)))}
            className="mt-4 border-[3px] border-[#14110F] bg-[#F6D186] px-3 py-1.5 font-mono text-[11px] font-bold uppercase text-[#14110F] shadow-[3px_3px_0_0_#14110F] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
          >
            {all ? 'Flip all back' : 'Flip all'}
          </button>
        </div>
      </Hero>
      <div className="px-5 pb-14 sm:px-7">
        <PosterHead item={item} theme={theme} isKey={isKey} />
        <ul className="mt-8 border-t-[3px] border-[#14110F]">
          {item.entries.map((e) => (
            <li key={e.title} className="border-b-[3px] border-[#14110F] py-4">
              <p className="font-extrabold">{e.title}</p>
              <p className="mt-1 text-[14.5px] leading-relaxed">{e.description}</p>
              {e.tags?.length > 0 && <Tags tags={e.tags} theme={theme} />}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

/* ===================================================================== */
/* MAILBOX: the letter writes itself as you type, then folds into the    */
/* envelope and opens your mail app.                                     */
/* ===================================================================== */

export function MailboxPoster({ item, theme, isKey, profile }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    if (!name || !message) return setError('Add your name and a short message first.');
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError('That email address does not look right.');
    setError('');
    setSent(true);
    const subject = `Hello from ${name}`;
    const body = `${message}\n\n— ${name}${email ? ` (${email})` : ''}`;
    setTimeout(() => {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }, 1100);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const field = 'mt-1 w-full border-[3px] border-[#14110F] bg-[#FFFDF7] px-3 py-2 text-[15px] font-medium outline-none placeholder:text-[#14110F]/35 focus:bg-[#F6D186]/40';

  return (
    <>
      <Hero bg={theme.hero} fg={theme.heroInk} label="Write a letter" hint={sent ? 'Sealed ✓' : 'Live preview'}>
        <div className="relative h-[250px] px-5 pb-6 pt-4 sm:px-7">
          {/* envelope back */}
          <div className="absolute inset-x-5 bottom-6 h-[120px] border-[3px] border-[#14110F] bg-[#E07A5F] sm:inset-x-7" />
          {/* letter */}
          <motion.div
            className="absolute inset-x-10 top-4 h-[190px] overflow-hidden border-[3px] border-[#14110F] bg-[#FFFDF7] p-3 font-mono text-[11px] leading-relaxed text-[#14110F] shadow-[4px_4px_0_0_#14110F] sm:inset-x-14"
            animate={sent ? { y: 90, scaleY: 0.5, opacity: 0.9 } : { y: 0, scaleY: 1, rotate: -1.5 }}
            transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
            style={{ originY: 1 }}
          >
            <p className="font-bold">Dear {profile.name.split(' ')[0]},</p>
            <p className="mt-1.5 line-clamp-5 whitespace-pre-wrap">{form.message || 'Your message appears here as you type…'}</p>
            <p className="mt-2 font-bold">— {form.name || 'You'}</p>
          </motion.div>
          {/* envelope front flap */}
          <div className="absolute inset-x-5 bottom-6 h-[120px] border-[3px] border-[#14110F] bg-[#E8957F] [clip-path:polygon(0_0,50%_55%,100%_0,100%_100%,0_100%)] sm:inset-x-7" />
          <AnimatePresence>
            {sent && (
              <motion.div className="absolute bottom-12 right-10" initial={{ scale: 2.4, opacity: 0, rotate: -30 }} animate={{ scale: 1, opacity: 1, rotate: -12 }} transition={{ delay: 0.6, type: 'spring', stiffness: 260, damping: 14 }}>
                <Stamp bg="#1D3557" fg="#F6D186" rotate={0}>
                  Posted · {new Date().getFullYear()}
                </Stamp>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Hero>
      <div className="px-5 pb-14 sm:px-7">
        <PosterHead item={item} theme={theme} isKey={isKey} />
        <form onSubmit={submit} className="mt-8 space-y-4" noValidate>
          <label className="block">
            <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em]">Your name</span>
            <input className={field} value={form.name} onChange={update('name')} autoComplete="name" placeholder="Jane Recruiter" maxLength={80} />
          </label>
          <label className="block">
            <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em]">Your email (optional)</span>
            <input className={field} type="email" value={form.email} onChange={update('email')} autoComplete="email" placeholder="jane@company.com" maxLength={120} />
          </label>
          <label className="block">
            <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em]">Message</span>
            <textarea className={`${field} min-h-[120px] resize-y`} value={form.message} onChange={update('message')} placeholder="We are hiring for…" maxLength={2000} />
          </label>
          {error && (
            <p role="alert" className="inline-block bg-[#14110F] px-2 py-1 font-mono text-[11px] font-bold text-[#F6D186]">
              {error}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button type="submit" className="border-[3px] border-[#14110F] bg-[#E07A5F] px-5 py-2.5 font-display text-[20px] uppercase tracking-wide text-[#14110F] shadow-[4px_4px_0_0_#14110F] active:translate-x-1 active:translate-y-1 active:shadow-none">
              Seal & send →
            </button>
            <button type="button" onClick={copy} className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] underline decoration-[3px] underline-offset-4">
              {copied ? 'Copied ✓' : `Copy ${profile.email}`}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

/* ===================================================================== */
/* DIRECTORY: swinging signpost links + a tear-off CV ticket.            */
/* ===================================================================== */

const SIGN_COLORS = ['#E07A5F', '#1D3557', '#F6D186', '#A8DADC'];

export function DirectoryPoster({ item, theme, isKey, profile }) {
  const cv = item.links?.find((l) => /cv/i.test(l.label))?.href ?? profile.cvUrl;
  const others = (item.links ?? []).filter((l) => l.href !== cv);
  const [torn, setTorn] = useState(false);
  const linkRef = useRef(null);
  const tear = () => {
    if (torn) return;
    setTorn(true);
    setTimeout(() => linkRef.current?.click(), 450);
  };

  return (
    <>
      <Hero bg={theme.hero} fg={theme.heroInk} label="Directory" hint="Signs swing · ticket tears">
        <div className="relative px-5 pb-6 pt-4 sm:px-7">
          <div className="absolute bottom-6 left-1/2 top-2 w-3 -translate-x-1/2 border-x-[3px] border-[#14110F] bg-[#1D3557]" />
          <div className="relative space-y-3">
            {[...others, { label: profile.email, href: `mailto:${profile.email}` }].map((l, i) => {
              const right = i % 2 === 0;
              const bg = SIGN_COLORS[i % SIGN_COLORS.length];
              const dark = bg === '#1D3557';
              return (
                <motion.a
                  key={l.href}
                  href={l.href}
                  target={isExternal(l.href) ? '_blank' : undefined}
                  rel={isExternal(l.href) ? 'noopener noreferrer' : undefined}
                  className={`relative flex w-[78%] items-center border-[3px] border-[#14110F] py-2.5 font-display text-[22px] uppercase leading-none tracking-wide shadow-[4px_4px_0_0_#14110F] ${right ? 'ml-auto justify-end pr-8 pl-4' : 'justify-start pl-8 pr-4'}`}
                  style={{
                    background: bg,
                    color: dark ? '#EDF6F9' : '#14110F',
                    clipPath: right ? 'polygon(0 0, 92% 0, 100% 50%, 92% 100%, 0 100%)' : 'polygon(8% 0, 100% 0, 100% 100%, 8% 100%, 0 50%)',
                    originX: right ? 0 : 1,
                  }}
                  initial={{ rotate: right ? -4 : 4 }}
                  whileHover={{ rotate: [right ? -4 : 4, right ? 5 : -5, right ? -2 : 2, 0] }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="truncate">{l.label}</span>
                  <span className={`absolute font-mono text-[11px] ${right ? 'left-3' : 'right-3'}`}>{right ? '→' : '←'}</span>
                </motion.a>
              );
            })}
          </div>
        </div>
      </Hero>
      <div className="px-5 pb-14 sm:px-7">
        <PosterHead item={item} theme={theme} isKey={isKey} />

        {/* tear-off ticket */}
        <div className="mt-8 flex items-stretch">
          <div className="flex-1 border-[3px] border-r-0 border-[#14110F] bg-[#F6D186] p-4 text-[#14110F]">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]">Admit one · Curriculum vitae</p>
            <p className="mt-1 font-display text-[34px] uppercase leading-[0.9]">{profile.name}</p>
            <p className="mt-1 font-mono text-[10.5px] font-bold uppercase">{profile.role}</p>
          </div>
          <motion.button
            type="button"
            onClick={tear}
            drag={torn ? false : 'x'}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={(_, info) => info.offset.x > 50 && tear()}
            animate={torn ? { x: 160, y: 40, rotate: 28, opacity: 0 } : { x: 0, y: 0, rotate: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeIn' }}
            aria-label="Tear the ticket to download the CV"
            className="relative flex w-[92px] shrink-0 cursor-grab touch-none flex-col items-center justify-center border-[3px] border-l-0 border-[#14110F] bg-[#E07A5F] text-[#14110F] active:cursor-grabbing"
          >
            <span className="absolute -left-[2px] top-0 h-full w-[3px] border-l-[3px] border-dashed border-[#14110F]" />
            <span className="font-display text-[22px] uppercase leading-none">CV</span>
            <span className="mt-1 font-mono text-[9px] font-bold uppercase tracking-[0.1em]">Tear →</span>
          </motion.button>
        </div>
        <p className="mt-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] opacity-70">{torn ? 'Downloading your copy…' : 'Drag or tap the stub to download the PDF'}</p>
        <a ref={linkRef} href={cv} download className="mt-4 inline-block font-mono text-[11px] font-bold uppercase underline decoration-[3px] underline-offset-4">
          Or download CV directly ↓
        </a>
        {torn && (
          <button type="button" onClick={() => setTorn(false)} className="ml-4 font-mono text-[11px] font-bold uppercase underline underline-offset-4">
            Reprint ticket
          </button>
        )}
      </div>
    </>
  );
}
