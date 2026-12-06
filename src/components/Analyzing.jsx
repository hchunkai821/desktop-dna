import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';

const STEPS = ['正在分析你的 Excel 承受度…', '計算手腕疲勞指數…', '配對專屬質感裝備…'];
const DURATION = 1400;

export default function Analyzing({ onDone }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), DURATION / 3);
    const t2 = setTimeout(() => setStep(2), (DURATION / 3) * 2);
    const t3 = setTimeout(onDone, DURATION);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, [onDone]);

  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center px-8">
      <div className="card-shadow relative h-44 w-44 overflow-hidden rounded-[28px] border border-line bg-white">
        <div className="absolute inset-4 grid grid-cols-6 grid-rows-6 gap-1.5">
          {Array.from({ length: 36 }).map((_, i) => (
            <motion.span
              key={i}
              className="rounded-[4px] bg-mist"
              animate={{ backgroundColor: ['#F6F5F1', i % 7 === 0 ? '#18181B' : '#E5E4DF', '#F6F5F1'] }}
              transition={{ duration: 1.1, delay: (i % 6) * 0.06 + Math.floor(i / 6) * 0.05, repeat: Infinity }}
            />
          ))}
        </div>
        <motion.div
          className="absolute inset-x-0 h-[2px] bg-ink shadow-[0_0_18px_4px_rgba(24,24,27,0.18)]"
          initial={{ top: '8%' }}
          animate={{ top: ['8%', '92%', '8%'] }}
          transition={{ duration: 1.4, ease: 'easeInOut', repeat: Infinity }}
        />
      </div>

      <p className="font-en mt-10 text-[11px] font-semibold tracking-[0.22em] text-sub">ANALYZING YOUR DESKTOP DNA</p>

      <div className="mt-4 h-7 w-full text-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={step}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="text-[16px] font-bold text-ink"
          >
            {STEPS[step]}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="mt-6 h-[3px] w-48 overflow-hidden rounded-full bg-line">
        <motion.div
          className="h-full bg-ink"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: DURATION / 1000, ease: 'easeInOut' }}
        />
      </div>

      <ul className="mt-8 flex flex-col gap-2">
        {STEPS.map((s, i) => (
          <li key={s} className={`flex items-center gap-2 text-[12px] transition-colors ${i < step ? 'text-ink' : 'text-[#B4B4BA]'}`}>
            <span
              className={`flex h-4 w-4 items-center justify-center rounded-full transition-colors ${i < step ? 'bg-ink text-white' : 'bg-line'}`}
            >
              {i < step && <Check size={10} strokeWidth={3} />}
            </span>
            {s.replace('…', '')}
          </li>
        ))}
      </ul>
    </div>
  );
}
