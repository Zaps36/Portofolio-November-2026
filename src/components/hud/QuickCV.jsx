import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

function Tags({ tags }) {
  return (
    <ul className="mt-2 flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <li key={t} className="border-2 border-neutral-900 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.06em]">
          {t}
        </li>
      ))}
    </ul>
  );
}

function Links({ links }) {
  return (
    <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
      {links.map((l) => (
        <li key={l.href + l.label}>
          <a href={l.href} target="_blank" rel="noopener noreferrer" className="font-mono text-[11px] font-bold uppercase underline decoration-2 underline-offset-4">
            {l.label} ↗
          </a>
        </li>
      ))}
    </ul>
  );
}

/**
 * Quick CV View (Mode Ringkas): a print-ready editorial resume built from
 * every room in portfolioData.js, in chronological chapter order.
 */
export default function QuickCV({ open, profile, rooms, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cv"
          className="print-area fixed inset-0 z-50 overflow-y-auto bg-[#FFF1DE] text-neutral-900"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Quick CV View"
        >
          <CVContent profile={profile} rooms={rooms} onClose={onClose} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CVContent({ profile, rooms, onClose }) {
  const backRef = useRef(null);
  useEffect(() => {
    backRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <>
      <div className="no-print sticky top-0 z-10 border-b-[3px] border-neutral-900 bg-neutral-900 text-[#F2C14E]">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-3 sm:px-8">
          <button ref={backRef} type="button" onClick={onClose} className="font-mono text-[11px] uppercase tracking-[0.14em] hover:underline">
            ← Back to rooms
          </button>
          <div className="flex items-center gap-2">
            <a
              href={profile.cvUrl}
              download
              className="border-[3px] border-[#F2C14E] px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] hover:bg-[#F2C14E] hover:text-neutral-900"
            >
              PDF ↓
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="border-[3px] border-[#F2C14E] bg-[#F2C14E] px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-neutral-900 hover:bg-transparent hover:text-[#F2C14E]"
            >
              Print
            </button>
          </div>
        </div>
      </div>

      <article className="cv-sheet mx-auto max-w-4xl px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
        <header className="grid gap-6 border-b-[6px] border-neutral-900 pb-8 sm:grid-cols-[1fr_auto]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">Curriculum Vitae · Mode Ringkas</p>
            <h1 className="mt-3 font-display text-6xl uppercase leading-[0.85] tracking-wide sm:text-8xl">{profile.name}</h1>
            <p className="mt-3 text-lg font-medium text-neutral-700">{profile.role}</p>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-neutral-700">{profile.summary}</p>
          </div>
          <ul className="space-y-1 font-mono text-[11.5px] leading-relaxed sm:text-right">
            <li>{profile.location}</li>
            <li>
              <a href={`mailto:${profile.email}`} className="underline underline-offset-4">
                {profile.email}
              </a>
            </li>
            {profile.website && (
              <li>
                <a href={profile.website} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  {profile.website.replace(/^https?:\/\//, '')}
                </a>
              </li>
            )}
            {profile.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </header>

        {rooms.map((room) => {
          const sections = room.objects.filter((o) => o.entries?.length > 0);
          if (!sections.length) return null;
          return (
            <section key={room.id} className="cv-chapter mt-12">
              <div className="flex items-baseline justify-between gap-4 border-b-[3px] border-neutral-900 pb-2">
                <h2 className="font-display text-3xl uppercase leading-none tracking-wide sm:text-4xl">
                  <span className="mr-3 inline-block bg-neutral-900 px-1.5 py-0.5 align-middle font-mono text-sm font-bold text-[#F2C14E]">{room.number}</span>
                  {room.chapter}
                </h2>
                <span className="shrink-0 font-mono text-[11px] text-neutral-500">{room.period}</span>
              </div>

              {sections.map((obj) => (
                <div key={obj.id} className="cv-block mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-[11rem_1fr]">
                  <h3 className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-neutral-500">{obj.kicker}</h3>
                  <ul className="space-y-5">
                    {obj.entries.map((e, i) => (
                      <li key={`${e.title}-${i}`} className="cv-entry">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                          <p className="text-[15.5px] font-semibold tracking-tight">{e.title}</p>
                          {e.period && <p className="font-mono text-[11px] text-neutral-500">{e.period}</p>}
                        </div>
                        {e.org && <p className="text-[13.5px] text-neutral-500">{e.org}</p>}
                        {e.description && <p className="mt-1.5 text-[14px] leading-relaxed text-neutral-700">{e.description}</p>}
                        {e.tags?.length > 0 && <Tags tags={e.tags} />}
                        {e.links?.length > 0 && <Links links={e.links} />}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          );
        })}

        <footer className="mt-16 border-t-[6px] border-neutral-900 pt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-500">
          {profile.name} · {profile.email} · {profile.location}
        </footer>
      </article>
    </>
  );
}
