import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { QUESTIONS } from '../data.js';

const LETTERS = ['A', 'B', 'C', 'D'];
const pad = (n) => String(n).padStart(2, '0');

export default function Quiz({ answers, onAnswer, onBack }) {
  const index = answers.length;
  const q = QUESTIONS[Math.min(index, QUESTIONS.length - 1)];
  const [picked, setPicked] = useState(null);
  const [dir, setDir] = useState(1);
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const choose = (opt, i) => {
    if (picked !== null) return;
    setPicked(i);
    setDir(1);
    timer.current = setTimeout(() => {
      setPicked(null);
      onAnswer(opt.type);
    }, 380);
  };

  const back = () => {
    if (picked !== null) return;
    setDir(-1);
    onBack();
  };

  return (
    <div className="flex min-h-[100dvh] flex-col px-6 pb-8 pt-[max(1.25rem,env(safe-area-inset-top))]">
      <header className="flex items-center justify-between">
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={back}
          className="-ml-2 inline-flex h-10 items-center gap-0.5 rounded-xl px-2 text-[14px] font-medium text-sub"
        >
          <ChevronLeft size={18} strokeWidth={2} />
          {index === 0 ? '首頁' : '上一題'}
        </motion.button>
        <span className="font-en text-[13px] font-semibold tracking-[0.12em] text-ink">
          {pad(index + 1)} <span className="text-[#A1A1A8]">/ {pad(QUESTIONS.length)}</span>
        </span>
      </header>

      <div className="mt-3 grid grid-cols-4 gap-1.5">
        {QUESTIONS.map((_, i) => (
          <div key={i} className="h-[3px] overflow-hidden rounded-full bg-line">
            <motion.div
              className="h-full rounded-full bg-ink"
              initial={false}
              animate={{ width: i < index || (i === index && picked !== null) ? '100%' : i === index ? '35%' : '0%' }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait" custom={dir}>
        <motion.section
          key={index}
          custom={dir}
          initial={{ opacity: 0, x: dir * 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: dir * -24 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-1 flex-col"
        >
          <p className="font-en text-[11px] font-semibold tracking-[0.2em] text-sub">
            Q{index + 1} · {q.tag}
          </p>
          <h2 className="mt-3 text-[22px] font-bold leading-[1.45] text-ink">{q.title}</h2>

          <div className="mt-7 flex flex-col gap-3">
            {q.options.map((opt, i) => {
              const active = picked === i;
              return (
                <motion.button
                  type="button"
                  key={opt.type}
                  onClick={() => choose(opt, i)}
                  whileTap={{ scale: 0.98 }}
                  animate={{
                    backgroundColor: active ? '#18181B' : '#FFFFFF',
                    borderColor: active ? '#18181B' : '#E5E4DF',
                  }}
                  transition={{ duration: 0.18 }}
                  className="card-shadow flex w-full items-start gap-3.5 rounded-2xl border px-4 py-4 text-left"
                >
                  <span
                    className={`font-en mt-[1px] flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[12px] font-bold transition-colors ${
                      active ? 'bg-white text-ink' : 'bg-mist text-ink'
                    }`}
                  >
                    {LETTERS[i]}
                  </span>
                  <span className={`text-[15px] leading-[1.6] transition-colors ${active ? 'text-white' : 'text-ink'}`}>
                    {opt.text}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.section>
      </AnimatePresence>
    </div>
  );
}
