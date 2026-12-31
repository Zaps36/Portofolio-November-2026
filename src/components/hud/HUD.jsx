import { motion } from 'framer-motion';
import { pad2 } from '../../lib/progress';

/**
 * Minimal HUD overlay: progress (top-left), Quick CV toggle (top-right),
 * room navigator + toggles (bottom). Pure typography on the room background.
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
  const pct = total ? (inspectedCount / total) * 100 : 0;

  return (
    <div className="no-print pointer-events-none fixed inset-0 z-30 flex flex-col justify-between p-3 text-ink sm:p-5">
      {/* top row */}
      <div className="flex items-start justify-between gap-3">
        <div className="pointer-events-auto w-[min(19rem,58vw)]">
          <p className="truncate font-sans text-[13px] font-bold tracking-tight sm:text-sm">{profile.name}</p>
          <p className="mt-0.5 truncate font-mono text-[10px] uppercase tracking-[0.12em] text-ink/60">{profile.role}</p>
          <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.14em] sm:text-[11px]">
            Memories unlocked: <span className="font-bold tabular-nums">{pad2(inspectedCount)} / {pad2(total)}</span>
          </p>
          <div className="mt-1.5 h-[2px] w-full bg-ink/15" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={inspectedCount}>
            <motion.div className="h-full bg-ink" initial={false} animate={{ width: `${pct}%` }} transition={{ duration: 0.6, ease: 'easeOut' }} />
          </div>
          <div className="mt-3 border-l-2 border-ink pl-2.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/60">
              Room {room.number} · {room.chapter}
            </p>
            <p className="text-[15px] font-semibold leading-tight tracking-tight sm:text-lg">{room.name}</p>
            {unlockStatus && (
              <p className="mt-1 hidden font-mono text-[10px] uppercase tracking-[0.1em] text-ink/70 sm:block">
                {unlockStatus.done >= unlockStatus.needed ? '✓ Path to next room is open' : `${unlockStatus.hint} · ${unlockStatus.done}/${unlockStatus.needed}`}
              </p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenCV}
          className="pointer-events-auto group flex flex-col items-end border-[1.5px] border-ink bg-paper px-3 py-2 text-right transition-colors hover:bg-ink hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:px-4 sm:py-2.5"
        >
          <span className="text-[13px] font-bold leading-none tracking-tight sm:text-sm">Quick CV View</span>
          <span className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.16em] opacity-70">Mode Ringkas →</span>
        </button>
      </div>

      {/* bottom row */}
      <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-end sm:justify-between">
        <nav aria-label="Rooms" className="pointer-events-auto -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5">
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
                className={`shrink-0 rounded-full border-[1.5px] px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] transition-colors sm:text-[11px] ${
                  active ? 'border-ink bg-ink text-paper' : open ? 'border-ink bg-paper hover:bg-ink/10' : 'cursor-not-allowed border-ink/30 bg-transparent text-ink/40'
                }`}
              >
                {r.number}. {r.short}
                {!open && <span aria-label="locked"> ◦ locked</span>}
              </button>
            );
          })}
        </nav>

        <div className="pointer-events-auto flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/75 sm:gap-4 sm:text-[10.5px]">
          <Toggle label="Unlock all" checked={unlockAll} onChange={onToggleUnlockAll} />
          <Toggle label={sound ? 'Sound on' : 'Sound off'} checked={sound} onChange={onToggleSound} />
          <button type="button" onClick={onReset} className="underline-offset-4 hover:text-ink hover:underline">
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

function Toggle({ label, checked, onChange }) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={onChange} className="flex items-center gap-1.5 hover:text-ink">
      <span className={`relative inline-block h-3 w-6 rounded-full border border-ink transition-colors ${checked ? 'bg-ink' : 'bg-transparent'}`}>
        <span className={`absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full transition-all ${checked ? 'left-[13px] bg-paper' : 'left-[1px] bg-ink'}`} />
      </span>
      {label}
    </button>
  );
}
