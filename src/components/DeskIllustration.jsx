import { motion } from 'framer-motion';

/** Top-down abstract desk layout for the landing page, floating gently. */
export default function DeskIllustration() {
  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      className="relative mx-auto w-full max-w-[340px]"
    >
      <div className="card-shadow relative overflow-hidden rounded-[22px] border border-line bg-white p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-en text-[10px] font-semibold tracking-[0.18em] text-sub">LAYOUT · TOP VIEW</span>
          <span className="flex gap-1">
            <i className="h-1.5 w-1.5 rounded-full bg-[#1F2937]" />
            <i className="h-1.5 w-1.5 rounded-full bg-[#4A6B5D]" />
            <i className="h-1.5 w-1.5 rounded-full bg-[#8C735B]" />
            <i className="h-1.5 w-1.5 rounded-full bg-[#6D5D8E]" />
          </span>
        </div>

        <svg viewBox="0 0 300 190" className="block h-auto w-full" aria-hidden>
          {/* desk mat */}
          <rect x="6" y="6" width="288" height="178" rx="16" fill="#F6F5F1" />
          <rect x="34" y="96" width="232" height="80" rx="12" fill="#ECEAE4" />

          {/* monitor */}
          <rect x="70" y="18" width="160" height="58" rx="7" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />
          <rect x="80" y="28" width="62" height="38" rx="3" fill="#ECEEF1" />
          <rect x="150" y="28" width="70" height="6" rx="3" fill="#E5E4DF" />
          <rect x="150" y="40" width="52" height="6" rx="3" fill="#E5E4DF" />
          <rect x="150" y="52" width="60" height="6" rx="3" fill="#E5E4DF" />
          <path d="M86 58l10-10 9 6 12-14 12 9" stroke="#1F2937" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="138" y="76" width="24" height="8" rx="2" fill="#18181B" />

          {/* keyboard */}
          <rect x="52" y="112" width="136" height="44" rx="8" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />
          {Array.from({ length: 3 }).map((_, r) =>
            Array.from({ length: 10 }).map((__, c) => (
              <rect key={`${r}-${c}`} x={60 + c * 12.2} y={119 + r * 9.5} width="9" height="6.5" rx="1.6" fill={r === 1 && c === 4 ? '#4A6B5D' : '#E5E4DF'} />
            ))
          )}
          <rect x="84" y="147" width="72" height="4" rx="2" fill="#E5E4DF" />

          {/* mouse */}
          <rect x="206" y="112" width="30" height="46" rx="15" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />
          <path d="M221 112v16" stroke="#18181B" strokeWidth="1.4" />
          <rect x="218.5" y="118" width="5" height="9" rx="2.5" fill="#8C735B" />

          {/* coffee */}
          <circle cx="262" cy="46" r="17" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />
          <circle cx="262" cy="46" r="10" fill="#C8B59F" />
          <path d="M279 46h5" stroke="#18181B" strokeWidth="2" strokeLinecap="round" />

          {/* notebook */}
          <rect x="20" y="22" width="36" height="48" rx="4" fill="#6D5D8E" />
          <rect x="26" y="30" width="22" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.7" />
          <rect x="26" y="37" width="16" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.5" />
        </svg>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            ['FOCUS', '82'],
            ['ERGO', '64'],
            ['STYLE', '91'],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-mist px-2.5 py-2">
              <p className="font-en text-[9px] font-semibold tracking-[0.16em] text-sub">{k}</p>
              <p className="font-en text-[15px] font-bold leading-tight text-ink">
                {v}
                <span className="text-[10px] font-semibold text-sub">%</span>
              </p>
            </div>
          ))}
        </div>

        <motion.div
          className="pointer-events-none absolute inset-x-0 h-12 bg-gradient-to-b from-transparent via-white/60 to-transparent"
          initial={{ top: '-20%' }}
          animate={{ top: '110%' }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.2 }}
        />
      </div>
    </motion.div>
  );
}
