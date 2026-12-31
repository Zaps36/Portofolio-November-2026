import { motion } from 'framer-motion';
import { shade } from '../../lib/iso';

/**
 * Minimalist isometric avatar. Drawn around its feet at (0, 0).
 * facing: 1 = toward screen-right, -1 = toward screen-left.
 */
export default function Avatar({ facing = 1, moving = false, shirt = '#BC6C25', ink = '#1d1a17', skin = '#E9C2A0' }) {
  return (
    <g pointerEvents="none">
      <ellipse cx="2" cy="0.5" rx="10" ry="4.5" fill={ink} opacity="0.16" />
      <motion.g
        animate={moving ? { y: [0, -2.4, 0] } : { y: 0 }}
        transition={moving ? { duration: 0.36, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.2 }}
      >
        <g transform={`scale(${facing} 1)`}>
          {/* legs */}
          <motion.rect
            x="-5"
            y="-10"
            width="3.6"
            height="10"
            rx="1.6"
            fill={ink}
            animate={moving ? { y: [-10, -11.5, -10] } : { y: -10 }}
            transition={moving ? { duration: 0.36, repeat: Infinity } : { duration: 0.2 }}
          />
          <motion.rect
            x="1.4"
            y="-10"
            width="3.6"
            height="10"
            rx="1.6"
            fill={shade(ink, 0.15)}
            animate={moving ? { y: [-11.5, -10, -11.5] } : { y: -10 }}
            transition={moving ? { duration: 0.36, repeat: Infinity } : { duration: 0.2 }}
          />
          {/* backpack */}
          <rect x="-10.5" y="-24" width="5" height="11" rx="2" fill={shade(shirt, -0.3)} />
          {/* body */}
          <path d="M-8 -8.5 Q-8.5 -27 0 -27 Q8.5 -27 8 -8.5 Z" fill={shirt} />
          <path d="M2 -26.6 Q8.5 -26 8 -8.5 L3 -8.5 Z" fill="#000" opacity="0.1" />
          {/* scarf */}
          <path d="M-5.5 -25 Q0 -21.5 5.5 -25" fill="none" stroke={shade(shirt, 0.45)} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M3.6 -23.4 L5.2 -17.5" stroke={shade(shirt, 0.45)} strokeWidth="2" strokeLinecap="round" />
          {/* head */}
          <circle cx="0" cy="-34" r="7.5" fill={skin} />
          <path
            d="M-7.6 -34.5 Q-7.4 -43 0 -42.6 Q7.4 -42.4 7.7 -35 Q4 -38.6 -0.5 -37.8 Q-5 -37 -7.6 -34.5 Z"
            fill={ink}
          />
          <circle cx="3.6" cy="-33.6" r="0.95" fill={ink} />
          <circle cx="4.6" cy="-31" r="1.3" fill="#E59A8A" opacity="0.55" />
        </g>
      </motion.g>
    </g>
  );
}
