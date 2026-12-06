import { motion } from 'framer-motion';
import { ArrowRight, Clock3, ListChecks } from 'lucide-react';
import DeskIllustration from './DeskIllustration.jsx';
import PressButton from './PressButton.jsx';

const item = {
  hidden: { opacity: 0, y: 14 },
  show: (i) => ({ opacity: 1, y: 0, transition: { delay: 0.08 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] } }),
};

export default function Landing({ onStart }) {
  return (
    <div className="flex min-h-[100dvh] flex-col px-6 pb-6 pt-[max(1.75rem,env(safe-area-inset-top))]">
      <motion.div custom={0} variants={item} initial="hidden" animate="show" className="flex items-center justify-between">
        <span className="font-en text-[11px] font-semibold tracking-[0.2em] text-sub">DESKTOP DNA DIAGNOSTIC · 2026</span>
        <span className="h-2 w-2 rounded-full bg-ink" />
      </motion.div>

      <motion.h1
        custom={1}
        variants={item}
        initial="hidden"
        animate="show"
        className="mt-8 text-[30px] font-black leading-[1.28] tracking-tight text-ink"
      >
        你的桌面，
        <br />
        正在透支你的
        <br />
        生產力嗎？
      </motion.h1>

      <motion.p custom={2} variants={item} initial="hidden" animate="show" className="mt-4 text-[15px] leading-relaxed text-sub">
        4 道日常實戰情境，30 秒測出你的商務桌面人格與命定神隊友。
      </motion.p>

      <motion.div custom={3} variants={item} initial="hidden" animate="show" className="mt-8">
        <DeskIllustration />
      </motion.div>

      <motion.div custom={4} variants={item} initial="hidden" animate="show" className="mt-auto pt-8">
        <div className="mb-4 flex items-center justify-center gap-5 text-[12px] text-sub">
          <span className="inline-flex items-center gap-1.5">
            <ListChecks size={14} strokeWidth={1.8} /> 4 道情境題
          </span>
          <span className="h-3 w-px bg-line" />
          <span className="inline-flex items-center gap-1.5">
            <Clock3 size={14} strokeWidth={1.8} /> 約 30 秒
          </span>
        </div>
        <PressButton onClick={onStart} className="w-full">
          開始診斷 <ArrowRight size={18} strokeWidth={2.2} />
        </PressButton>
        <p className="mt-5 text-center text-[10px] leading-relaxed text-[#9A9AA0]">
          本網頁為羅技校園大使風格商務組申請之個人創意專案，非官方活動頁面；產品名稱與圖片版權屬 Logitech 所有。
        </p>
        <p className="mt-1.5 text-center text-[10px] font-medium leading-relaxed text-[#64646B]">
          僅限台大會研所黃俊凱申請羅技校園大使使用
        </p>
      </motion.div>
    </div>
  );
}
