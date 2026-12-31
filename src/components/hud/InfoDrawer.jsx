import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useDragControls } from 'framer-motion';
import { getPoster } from './posters';

/**
 * Poster drawer. Each object renders its own poster (unique visual and
 * interaction) from ./posters. Desktop: side drawer from the right.
 * Mobile: bottom sheet, dragged down by its top bar to close.
 */
export default function InfoDrawer({ item, room, objectIndex, profile, isMobile, onClose }) {
  const dragControls = useDragControls();
  const poster = item ? getPoster(item.id) : null;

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
              ? 'no-print fixed inset-x-0 bottom-0 z-40 max-h-[82vh] overflow-y-auto border-t-[3px] border-[#14110F]'
              : 'no-print fixed bottom-0 right-0 top-0 z-40 w-[min(520px,94vw)] overflow-y-auto border-l-[3px] border-[#14110F] shadow-[-8px_0_0_0_rgba(20,17,15,0.35)]'
          }
          style={{ background: poster.theme.paper, color: poster.theme.ink }}
          initial={isMobile ? { y: '100%' } : { x: '100%', rotate: 2 }}
          animate={isMobile ? { y: 0 } : { x: 0, rotate: 0 }}
          exit={isMobile ? { y: '100%' } : { x: '100%', rotate: 2 }}
          transition={{ type: 'spring', stiffness: 260, damping: 30 }}
          drag={isMobile ? 'y' : false}
          dragListener={false}
          dragControls={dragControls}
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={{ top: 0, bottom: 0.6 }}
          onDragEnd={(_, info) => {
            if (info.offset.y > 110 || info.velocity.y > 600) onClose();
          }}
        >
          <TopBar room={room} objectIndex={objectIndex} item={item} isMobile={isMobile} onClose={onClose} onHandleDown={(e) => dragControls.start(e)} accent={poster.theme.highlight} />
          <poster.Component item={item} theme={poster.theme} profile={profile} isKey={room.unlock?.objectId === item.id} />
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

function TopBar({ room, objectIndex, item, isMobile, onClose, onHandleDown, accent }) {
  const closeRef = useRef(null);
  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
  }, [item.id]);

  return (
    <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b-[3px] border-[#14110F] bg-[#14110F] py-2 pl-5 pr-2 sm:pl-7" onPointerDown={isMobile ? onHandleDown : undefined} style={{ touchAction: isMobile ? 'none' : undefined }}>
      <div className="flex min-w-0 items-center gap-3">
        {isMobile && <span className="h-1.5 w-8 shrink-0 bg-white/40" aria-hidden="true" />}
        <p className="truncate font-mono text-[10.5px] font-bold uppercase tracking-[0.18em]" style={{ color: accent }}>
          Room {room.number} / Object {String(objectIndex + 1).padStart(2, '0')} — {item.label}
        </p>
      </div>
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        onPointerDown={(e) => e.stopPropagation()}
        aria-label="Close panel"
        className="flex h-9 w-9 shrink-0 items-center justify-center border-[3px] border-white/80 text-white transition-colors hover:bg-white hover:text-[#14110F]"
      >
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M1 1 L11 11 M11 1 L1 11" stroke="currentColor" strokeWidth="2.2" />
        </svg>
      </button>
    </div>
  );
}
