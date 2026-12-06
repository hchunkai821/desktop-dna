import { motion } from 'framer-motion';

const VARIANTS = {
  primary: 'bg-ink text-white shadow-[0_6px_16px_-8px_rgba(24,24,27,0.5)]',
  secondary: 'bg-white text-ink border border-line card-shadow',
  ghost: 'bg-transparent text-sub',
};

/** Button with a subtle keycap-style press-and-bounce. */
export default function PressButton({ variant = 'primary', className = '', style, children, ...props }) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.98, y: 1 }}
      transition={{ type: 'spring', stiffness: 600, damping: 22 }}
      className={`inline-flex min-h-12 items-center [&_svg]:shrink-0 justify-center gap-2 rounded-2xl px-5 text-[15px] font-bold tracking-wide transition-colors disabled:opacity-60 ${VARIANTS[variant]} ${className}`}
      style={style}
      {...props}
    >
      {children}
    </motion.button>
  );
}
