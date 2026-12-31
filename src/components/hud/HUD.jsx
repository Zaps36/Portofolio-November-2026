import { motion } from 'framer-motion';
import { pad2 } from '../../lib/progress';

/**
 * Billboard HUD: poster block with the memory counter (top-left), a sticker
 * Quick CV button (top-right), chunky room tabs + toggles and a running
 * ticker tape (bottom).
 */
export default function HUD({
  profile,
  rooms,
  currentRoom,
  isRoomOpen,
  inspectedCount,
  total,
  unlockStatus,
  unlockAll,
  sound,
  onSelectRoom,
  onOpenCV,
  onToggleUnlockAll,
  onToggleSound,
  onReset,
}) {
  const room = rooms[currentRoom];
  const unlockedDone = unlockStatus && unlockStatus.done >= unlockStatus.needed;

  const tickerItems = [
    profile.name,
    profile.role,
    `Memories ${pad2(inspectedCount)}/${pad2(total)}`,
    `Now showing: ${room.name}`,
    room.chapter,
    unlockStatus ? (unlockedDone ? 'Next room open' : unlockStatus.hint) : 'Final stop: say hello',
    profile.location,
  ];

  return (
    <div className="no-print pointer-events-none fixed inset-0 z-30 flex flex-col justify-between">
      {/* top row */}
      <div className="flex items-start justify-between gap-3 p-3 sm:p-5">
        <motion.div
          key={room.id}
          className="hard-shadow pointer-events-auto relative w-[min(20rem,60vw)] border-[3px] border-line bg-panel text-line md:-rotate-[1.5deg]"
          initial={{ y: -12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center justify-between bg-line px-3 py-1">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-pop">Now showing</span>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-panel">Room {room.number}</span>
          </div>
          <div className="px-3 pb-3 pt-2 sm:px-4">
            <p className="truncate font-display text-[22px] uppercase leading-none tracking-wide sm:text-[26px]">{profile.name}</p>
            <p className="mt-1 truncate font-mono text-[9.5px] uppercase tracking-[0.14em] opacity-70">{profile.role}</p>

            <div className="mt-3 flex items-end gap-2">
              <span className="font-display text-[44px] leading-[0.8] sm:text-[52px]">{pad2(inspectedCount)}</span>
              <span className="pb-0.5 font-mono text-[10px] font-bold uppercase leading-tight tracking-[0.12em]">
                / {pad2(total)}
                <br />
                Memories unlocked
              </span>
            </div>
            <div className="mt-2 grid gap-[3px]" style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }} role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={inspectedCount}>
              {Array.from({ length: total }, (_, i) => (
                <motion.span
                  key={i}
                  className="h-2.5 border-2 border-line"
                  initial={false}
                  animate={{ backgroundColor: i < inspectedCount ? 'rgb(var(--line))' : 'rgba(0,0,0,0)' }}
                  transition={{ duration: 0.3, delay: i * 0.02 }}
                />
              ))}
            </div>

            <p className="mt-3 hidden font-display text-[18px] uppercase leading-none tracking-wide sm:block">{room.name}</p>
            {unlockStatus && (
              <p className="mt-1.5 hidden font-mono text-[10px] font-bold uppercase tracking-[0.08em] sm:block">
                {unlockedDone ? (
                  <span className="bg-line px-1.5 py-0.5 text-pop">Path open — walk to the exit</span>
                ) : (
                  <span>
                    {unlockStatus.hint} · {unlockStatus.done}/{unlockStatus.needed}
                  </span>
                )}
              </p>
            )}
          </div>
        </motion.div>

        <button
          type="button"
          onClick={onOpenCV}
          className="poster-btn pointer-events-auto flex rotate-[2deg] flex-col items-end border-[3px] border-line bg-pop px-3 py-2 text-right text-line hover:rotate-0 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-line sm:px-5 sm:py-3"
        >
          <span className="font-display text-[20px] uppercase leading-none tracking-wide sm:text-[26px]">Quick CV</span>
          <span className="mt-1 font-mono text-[9.5px] font-bold uppercase tracking-[0.16em]">Mode ringkas →</span>
        </button>
      </div>

      {/* bottom */}
      <div>
        <div className="flex flex-col items-stretch gap-2 px-3 pb-2 sm:flex-row sm:items-end sm:justify-between sm:px-5">
          <nav aria-label="Rooms" className="pointer-events-auto -mx-1 flex gap-2 overflow-x-auto px-1 pb-1.5 pt-1">
            {rooms.map((r, i) => {
              const open = isRoomOpen(i);
              const active = i === currentRoom;
              return (
                <button
                  key={r.id}
                  type="button"
                  disabled={!open}
                  onClick={() => onSelectRoom(i)}
                  aria-current={active ? 'true' : undefined}
                  className={`shrink-0 border-[3px] px-3 py-1.5 text-left transition-colors ${
                    active
                      ? 'border-line bg-line text-pop'
                      : open
                        ? 'poster-btn border-line bg-panel text-line'
                        : 'cursor-not-allowed border-dashed border-line/45 bg-transparent text-line/50'
                  }`}
                >
                  <span className="block font-mono text-[9px] font-bold tracking-[0.18em]">{open ? r.number : `${r.number} · LOCKED`}</span>
                  <span className="block font-display text-[16px] uppercase leading-none tracking-wide sm:text-[18px]">{r.short}</span>
                </button>
              );
            })}
          </nav>

          <div className="pointer-events-auto flex items-center gap-2 self-start border-[3px] border-line bg-panel px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-line sm:self-auto">
            <Toggle label="Unlock all" checked={unlockAll} onChange={onToggleUnlockAll} />
            <span className="h-4 w-[2px] bg-line/30" aria-hidden="true" />
            <Toggle label={sound ? 'Sound on' : 'Sound off'} checked={sound} onChange={onToggleSound} />
            <span className="h-4 w-[2px] bg-line/30" aria-hidden="true" />
            <button type="button" onClick={onReset} className="underline-offset-4 hover:underline">
              Reset
            </button>
          </div>
        </div>

        {/* ticker tape */}
        <div className="overflow-hidden border-t-[3px] border-line bg-line py-1.5" aria-hidden="true">
          <div className="marquee flex w-max whitespace-nowrap">
            {[0, 1].map((copy) => (
              <span key={copy} className="flex">
                {[...tickerItems, ...tickerItems].map((t, i) => (
                  <span key={`${copy}-${i}`} className="flex items-center font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-pop">
                    <span className="px-4">{t}</span>
                    <span className="text-panel">●</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Toggle({ label, checked, onChange }) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={onChange} className="flex items-center gap-1.5">
      <span className={`relative inline-block h-4 w-7 border-2 border-line transition-colors ${checked ? 'bg-line' : 'bg-transparent'}`}>
        <span className={`absolute top-1/2 h-2 w-2 -translate-y-1/2 transition-all ${checked ? 'left-[14px] bg-pop' : 'left-[2px] bg-line'}`} />
      </span>
      {label}
    </button>
  );
}
