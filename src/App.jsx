import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TOTAL_MEMORIES, profile, rooms } from './data/portfolioData';
import { palettes } from './theme/palettes';
import { useProgress } from './hooks/useProgress';
import { useMediaQuery } from './hooks/useMediaQuery';
import { isUnlockMet, unlockProgress } from './lib/progress';
import { rgbTriplet } from './lib/iso';
import { playSound } from './lib/sound';
import Room1Study from './components/isometric/Room1Study';
import Room2Lab from './components/isometric/Room2Lab';
import Room3Gallery from './components/isometric/Room3Gallery';
import Room4Lounge from './components/isometric/Room4Lounge';
import HUD from './components/hud/HUD';
import InfoDrawer from './components/hud/InfoDrawer';
import QuickCV from './components/hud/QuickCV';

const ROOM_COMPONENTS = {
  study: Room1Study,
  lab: Room2Lab,
  gallery: Room3Gallery,
  lounge: Room4Lounge,
};

const DRAWER_W = 460;

/**
 * App state machine
 *   mode:     'explore' (rooms) ⇄ 'cv' (Quick CV View)
 *   room:     currentRoom index, only rooms in `unlocked` (or unlockAll) are reachable
 *   drawer:   activeId of the inspected object, or null
 *   progress: inspected ids + unlocked rooms, persisted to localStorage
 */
export default function App() {
  const [progress, setProgress, resetProgress] = useProgress();
  const [activeId, setActiveId] = useState(null);
  const [mode, setMode] = useState('explore');
  const [toast, setToast] = useState(null);
  const isMobile = useMediaQuery('(max-width: 767px)');
  const toastTimer = useRef(null);

  const { inspected, unlocked, unlockAll, sound } = progress;
  const currentRoom = Math.min(Math.max(progress.currentRoom, 0), rooms.length - 1);
  const room = rooms[currentRoom];
  const palette = palettes[room.id];

  const isRoomOpen = useCallback((i) => i === 0 || unlockAll || unlocked.includes(i), [unlockAll, unlocked]);

  const sfx = useCallback(
    (kind) => {
      if (sound) playSound(kind);
    },
    [sound],
  );

  const showToast = useCallback((message) => {
    clearTimeout(toastTimer.current);
    setToast({ message, id: Date.now() });
    toastTimer.current = setTimeout(() => setToast(null), 3400);
  }, []);
  useEffect(() => () => clearTimeout(toastTimer.current), []);

  /* ------------------------------ actions ------------------------------ */

  const handleInspect = useCallback(
    (id) => {
      setActiveId(id);
      const wasNew = !inspected.includes(id);
      sfx('open');
      if (!wasNew) return;
      const nextInspected = [...inspected, id];
      const nextIndex = currentRoom + 1;
      const unlocksNow = nextIndex < rooms.length && !unlocked.includes(nextIndex) && isUnlockMet(room, nextInspected);
      setProgress((s) => ({
        ...s,
        inspected: s.inspected.includes(id) ? s.inspected : [...s.inspected, id],
        unlocked: unlocksNow && !s.unlocked.includes(nextIndex) ? [...s.unlocked, nextIndex] : s.unlocked,
      }));
      if (unlocksNow) {
        setTimeout(() => sfx('unlock'), 250);
        showToast(`Unlocked → ${rooms[nextIndex].number} · ${rooms[nextIndex].name}`);
      } else if (nextInspected.length === TOTAL_MEMORIES) {
        showToast('All memories unlocked. Thank you for visiting.');
      }
    },
    [inspected, currentRoom, unlocked, room, setProgress, sfx, showToast],
  );

  const goToRoom = useCallback(
    (i) => {
      if (i < 0 || i >= rooms.length || !isRoomOpen(i)) return;
      setActiveId(null);
      setProgress((s) => ({ ...s, currentRoom: i, seenIntro: true }));
    },
    [isRoomOpen, setProgress],
  );

  const handleExit = useCallback(() => {
    sfx('click');
    goToRoom(currentRoom + 1);
  }, [currentRoom, goToRoom, sfx]);

  const handleLockedExit = useCallback(() => {
    showToast(`Locked · ${room.unlock?.hint ?? ''}`);
  }, [room, showToast]);

  const dismissIntro = useCallback(() => {
    if (!progress.seenIntro) setProgress((s) => ({ ...s, seenIntro: true }));
  }, [progress.seenIntro, setProgress]);

  const onTap = useCallback(() => {
    sfx('click');
    dismissIntro();
  }, [sfx, dismissIntro]);

  const handleReset = useCallback(() => {
    if (window.confirm('Reset your exploration progress?')) {
      setActiveId(null);
      resetProgress();
    }
  }, [resetProgress]);

  /* ----------------------------- keyboard ------------------------------ */

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (mode === 'cv') setMode('explore');
      else if (activeId) setActiveId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, activeId]);

  /* ------------------------------ derived ------------------------------ */

  const activeObject = useMemo(() => room.objects.find((o) => o.id === activeId) ?? null, [room, activeId]);
  const activeIndex = activeObject ? room.objects.indexOf(activeObject) : 0;
  const status = room.unlock ? { ...unlockProgress(room, inspected), hint: room.unlock.hint } : null;
  if (status && isRoomOpen(currentRoom + 1)) status.done = status.needed;

  const cssVars = {
    '--ink': rgbTriplet(palette.ink),
    '--paper': rgbTriplet(palette.panel),
    '--accent': rgbTriplet(palette.accent),
  };

  const RoomComponent = ROOM_COMPONENTS[room.id];
  const drawerOpen = Boolean(activeObject) && mode === 'explore';

  return (
    <motion.div
      className="app-root relative h-[100dvh] w-full overflow-hidden font-sans text-ink"
      style={cssVars}
      initial={false}
      animate={{ backgroundColor: palette.bg }}
      transition={{ duration: 0.9, ease: 'easeInOut' }}
    >
      {/* stage */}
      <motion.main
        className="no-print absolute bottom-0 left-0 top-0 flex items-center justify-center px-2 pb-28 pt-44 sm:px-6 sm:pb-20 sm:pt-24"
        initial={false}
        animate={{ right: drawerOpen && !isMobile ? DRAWER_W : 0 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden={mode === 'cv'}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={room.id}
            className="h-full w-full max-w-[1100px]"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <RoomComponent
              room={room}
              palette={palette}
              inspected={inspected}
              activeId={activeId}
              exitOpen={isRoomOpen(currentRoom + 1)}
              nextRoomName={rooms[currentRoom + 1]?.name ?? ''}
              onInspect={handleInspect}
              onExit={handleExit}
              onLockedExit={handleLockedExit}
              onTap={onTap}
            />
          </motion.div>
        </AnimatePresence>
      </motion.main>

      <HUD
        profile={profile}
        rooms={rooms}
        currentRoom={currentRoom}
        isRoomOpen={isRoomOpen}
        inspectedCount={inspected.length}
        total={TOTAL_MEMORIES}
        unlockStatus={status}
        unlockAll={unlockAll}
        sound={sound}
        onSelectRoom={(i) => {
          sfx('click');
          goToRoom(i);
        }}
        onOpenCV={() => {
          sfx('click');
          setActiveId(null);
          setMode('cv');
        }}
        onToggleUnlockAll={() => {
          setProgress((s) => ({ ...s, unlockAll: !s.unlockAll }));
          if (!unlockAll) sfx('unlock');
        }}
        onToggleSound={() => {
          const next = !sound;
          setProgress((s) => ({ ...s, sound: next }));
          if (next) playSound('click');
        }}
        onReset={handleReset}
      />

      {/* first-visit hint */}
      <AnimatePresence>
        {!progress.seenIntro && mode === 'explore' && (
          <motion.div
            className="no-print pointer-events-none fixed inset-x-0 bottom-28 z-30 flex justify-center px-4 sm:bottom-24"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
          >
            <p className="max-w-md border-l-2 border-ink bg-paper px-4 py-2.5 font-mono text-[11px] uppercase leading-relaxed tracking-[0.1em]">
              Click the floor to walk · Objects with a pulsing ring hold memories
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            role="status"
            aria-live="polite"
            className="no-print pointer-events-none fixed inset-x-0 bottom-28 z-40 flex justify-center px-4 sm:bottom-24"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25 }}
          >
            <p className="bg-ink px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-paper">{toast.message}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <InfoDrawer
        item={mode === 'explore' ? activeObject : null}
        room={room}
        objectIndex={activeIndex}
        profile={profile}
        isMobile={isMobile}
        onClose={() => setActiveId(null)}
      />

      <QuickCV open={mode === 'cv'} profile={profile} rooms={rooms} onClose={() => setMode('explore')} />
    </motion.div>
  );
}
