import { AnimatePresence, motion } from 'framer-motion';

/**
 * Street-billboard backdrop behind the isometric stage: halftone print dots,
 * a giant room word, an outlined chapter number and a strip of poster tape.
 */
export default function BillboardBackdrop({ room }) {
  return (
    <div className="no-print pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="halftone absolute inset-0" />

      <AnimatePresence mode="wait">
        <motion.div
          key={room.id}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          {/* giant billboard word */}
          <motion.span
            className="absolute left-1/2 top-[46%] block select-none whitespace-nowrap font-display uppercase leading-[0.78] text-mega"
            style={{ fontSize: 'clamp(9rem, 30vw, 34rem)' }}
            initial={{ x: '-42%', y: '-50%', opacity: 0 }}
            animate={{ x: '-50%', y: '-50%', opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {room.short}
          </motion.span>

          {/* outlined chapter number */}
          <motion.span
            className="text-outline absolute bottom-[13vh] right-[3vw] select-none font-display leading-none"
            style={{ fontSize: 'clamp(6rem, 16vw, 18rem)' }}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {room.number}
          </motion.span>

          {/* poster tape strip with the chapter name */}
          <motion.div
            className="absolute left-[-6vw] top-[62%] hidden w-[46vw] -rotate-[8deg] bg-line py-1.5 md:block"
            initial={{ x: '-30%' }}
            animate={{ x: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="whitespace-nowrap pl-[8vw] font-mono text-[11px] font-bold uppercase tracking-[0.3em] text-pop">
              Chapter {room.number} — {room.chapter} — {room.period}
            </p>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
