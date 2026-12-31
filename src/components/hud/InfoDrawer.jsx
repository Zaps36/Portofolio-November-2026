import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useDragControls } from 'framer-motion';

/**
 * Editorial info panel. Desktop: side drawer from the right.
 * Mobile: bottom sheet that can be dragged down to close.
 */
export default function InfoDrawer({ item, room, objectIndex, profile, isMobile, onClose }) {
  const dragControls = useDragControls();
  return (
    <AnimatePresence>
      {item && (
        <motion.aside
          key={item.id}
          role="dialog"
          aria-modal="false"
          aria-labelledby="drawer-title"
          className={
            isMobile
              ? 'no-print fixed inset-x-0 bottom-0 z-40 max-h-[78vh] overflow-y-auto border-t-2 border-neutral-900 bg-[#FFFDF9] text-neutral-900'
              : 'no-print fixed bottom-0 right-0 top-0 z-40 w-[min(460px,92vw)] overflow-y-auto border-l-2 border-neutral-900 bg-[#FFFDF9] text-neutral-900'
          }
          initial={isMobile ? { y: '100%' } : { x: '100%' }}
          animate={isMobile ? { y: 0 } : { x: 0 }}
          exit={isMobile ? { y: '100%' } : { x: '100%' }}
          transition={{ type: 'tween', duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          drag={isMobile ? 'y' : false}
          dragListener={false}
          dragControls={dragControls}
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={{ top: 0, bottom: 0.6 }}
          onDragEnd={(_, info) => {
            if (info.offset.y > 110 || info.velocity.y > 600) onClose();
          }}
        >
          <DrawerBody
            item={item}
            room={room}
            objectIndex={objectIndex}
            profile={profile}
            isMobile={isMobile}
            onClose={onClose}
            onHandleDown={(e) => dragControls.start(e)}
          />
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

function DrawerBody({ item, room, objectIndex, profile, isMobile, onClose, onHandleDown }) {
  const closeRef = useRef(null);
  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
  }, [item.id]);

  return (
    <div className="px-6 pb-10 pt-4 sm:px-9 sm:pt-6">
      {isMobile && (
        <div className="-mt-4 flex cursor-grab touch-none justify-center pb-4 pt-4" onPointerDown={onHandleDown} aria-hidden="true">
          <div className="h-1 w-10 rounded-full bg-neutral-900/25" />
        </div>
      )}
      <div className="flex items-center justify-between border-b border-neutral-900 pb-3">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em]">
          Room {room.number} / Object {String(objectIndex + 1).padStart(2, '0')}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close panel"
          className="flex h-8 w-8 items-center justify-center border border-neutral-900 font-mono text-sm transition-colors hover:bg-neutral-900 hover:text-[#FFFDF9]"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M1 1 L11 11 M11 1 L1 11" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
      </div>

      <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">{item.kicker}</p>
      <h2 id="drawer-title" className="mt-2 text-[28px] font-bold leading-[1.08] tracking-tight sm:text-[32px]">
        {item.title}
      </h2>
      {item.period && <p className="mt-3 font-mono text-xs tracking-[0.08em] text-neutral-600">{item.period}</p>}
      <p className="mt-6 text-[15px] leading-relaxed text-neutral-700">{item.summary}</p>

      {item.type === 'contact' && <ContactForm profile={profile} />}
      {item.type === 'directory' && <Directory item={item} profile={profile} />}

      {item.entries?.length > 0 && (
        <ol className="mt-9 border-t border-neutral-900">
          {item.entries.map((e, i) => (
            <li key={`${e.title}-${i}`} className="grid grid-cols-[4.5rem_1fr] gap-4 border-b border-neutral-200 py-5 sm:grid-cols-[5.5rem_1fr]">
              <p className="pt-0.5 font-mono text-[11px] leading-snug text-neutral-500">{e.period ?? String(i + 1).padStart(2, '0')}</p>
              <div>
                <h3 className="text-[15.5px] font-semibold leading-snug tracking-tight">{e.title}</h3>
                {e.org && <p className="mt-0.5 text-[13px] text-neutral-500">{e.org}</p>}
                {e.description && <p className="mt-2 text-[14px] leading-relaxed text-neutral-700">{e.description}</p>}
                {e.tags?.length > 0 && <Tags tags={e.tags} />}
                {e.links?.length > 0 && <Links links={e.links} />}
              </div>
            </li>
          ))}
        </ol>
      )}

      {item.type !== 'directory' && item.links?.length > 0 && (
        <div className="mt-6">
          <Links links={item.links} />
        </div>
      )}
    </div>
  );
}

export function Tags({ tags }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <li key={t} className="border border-neutral-300 px-1.5 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.06em] text-neutral-600">
          {t}
        </li>
      ))}
    </ul>
  );
}

function isExternal(href) {
  return /^https?:\/\//.test(href);
}

export function Links({ links }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
      {links.map((l) => (
        <li key={l.href + l.label}>
          <a
            href={l.href}
            target={isExternal(l.href) ? '_blank' : undefined}
            rel={isExternal(l.href) ? 'noopener noreferrer' : undefined}
            className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-neutral-900 underline decoration-neutral-400 underline-offset-4 hover:decoration-neutral-900"
          >
            {l.label} ↗
          </a>
        </li>
      ))}
    </ul>
  );
}

function ContactForm({ profile }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    if (!name || !message) {
      setError('Please add your name and a short message.');
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('That email address does not look right.');
      return;
    }
    setError('');
    const subject = `Hello from ${name}`;
    const body = `${message}\n\n— ${name}${email ? ` (${email})` : ''}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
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

  const field =
    'mt-1.5 w-full border-0 border-b-[1.5px] border-neutral-900 bg-transparent px-0 py-2 text-[15px] outline-none placeholder:text-neutral-400 focus:border-neutral-900 focus:ring-0';

  return (
    <form onSubmit={submit} className="mt-8 space-y-5" noValidate>
      <label className="block">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-neutral-500">Your name</span>
        <input className={field} value={form.name} onChange={update('name')} autoComplete="name" placeholder="Jane Recruiter" maxLength={80} />
      </label>
      <label className="block">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-neutral-500">Your email (optional)</span>
        <input className={field} type="email" value={form.email} onChange={update('email')} autoComplete="email" placeholder="jane@company.com" maxLength={120} />
      </label>
      <label className="block">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-neutral-500">Message</span>
        <textarea className={`${field} min-h-[110px] resize-y`} value={form.message} onChange={update('message')} placeholder="We are hiring for…" maxLength={2000} />
      </label>
      {error && (
        <p role="alert" className="font-mono text-[11px] text-[#B23A2B]">
          {error}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button type="submit" className="border-[1.5px] border-neutral-900 bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-[#FFFDF9] transition-colors hover:bg-transparent hover:text-neutral-900">
          Send letter →
        </button>
        <button type="button" onClick={copy} className="font-mono text-[11px] uppercase tracking-[0.1em] underline underline-offset-4">
          {copied ? 'Copied ✓' : `Copy ${profile.email}`}
        </button>
      </div>
    </form>
  );
}

function Directory({ item, profile }) {
  const cv = item.links?.find((l) => /cv/i.test(l.label))?.href ?? profile.cvUrl;
  const others = (item.links ?? []).filter((l) => l.href !== cv);
  return (
    <div className="mt-8">
      <a
        href={cv}
        download
        className="flex items-center justify-between border-[1.5px] border-neutral-900 bg-neutral-900 px-5 py-4 text-[#FFFDF9] transition-colors hover:bg-transparent hover:text-neutral-900"
      >
        <span className="text-base font-semibold">Download CV</span>
        <span className="font-mono text-[11px] uppercase tracking-[0.12em]">PDF ↓</span>
      </a>
      <ul className="mt-4 border-t border-neutral-900">
        {others.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between border-b border-neutral-200 py-3.5 text-[15px] font-medium hover:bg-neutral-100"
            >
              {l.label}
              <span className="font-mono text-xs">↗</span>
            </a>
          </li>
        ))}
        <li>
          <a href={`mailto:${profile.email}`} className="flex items-center justify-between border-b border-neutral-200 py-3.5 text-[15px] font-medium hover:bg-neutral-100">
            {profile.email}
            <span className="font-mono text-xs">✉</span>
          </a>
        </li>
      </ul>
    </div>
  );
}
