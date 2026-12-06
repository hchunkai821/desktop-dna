import { useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Copy, ImageDown, Lightbulb, RotateCcw, TrendingUp } from 'lucide-react';
import ResultCard, { CARD_H, CARD_W } from './ResultCard.jsx';
import ExportModal from './ExportModal.jsx';
import PressButton from './PressButton.jsx';
import { PERSONAS } from '../data.js';
import { exportCardToPng } from '../lib/exportCard.js';

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for in-app browsers without Clipboard API permissions
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  }
}

function Accordion({ icon: Icon, title, en, accent, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="card-shadow overflow-hidden rounded-2xl border border-line bg-white">
      <button type="button" onClick={() => setOpen((v) => !v)} className="flex w-full items-center gap-3 px-4 py-4 text-left">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl" style={{ background: `${accent}14`, color: accent }}>
          <Icon size={16} strokeWidth={2} />
        </span>
        <span className="flex-1">
          <span className="font-en block text-[10px] font-semibold tracking-[0.18em] text-sub">{en}</span>
          <span className="block text-[15px] font-bold text-ink">{title}</span>
        </span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }} className="text-sub">
          <ChevronDown size={18} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="px-4 pb-4 text-[14px] leading-[1.75] text-[#3F3F46]">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Result({ type, onRestart }) {
  const p = PERSONAS[type];
  const cardRef = useRef(null);
  const wrapRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [copied, setCopied] = useState(false);
  const [modal, setModal] = useState({ open: false, image: null, loading: false, error: '' });

  // Shrink the fixed-size card to fit narrow screens (e.g. 320–360px wide phones)
  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;
    const update = () => setScale(Math.min(1, el.clientWidth / CARD_W));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const saveCard = async () => {
    if (modal.image) return setModal((m) => ({ ...m, open: true }));
    setModal({ open: true, image: null, loading: true, error: '' });
    try {
      const image = await exportCardToPng(cardRef.current);
      setModal({ open: true, image, loading: false, error: '' });
    } catch (e) {
      console.error(e);
      setModal({ open: true, image: null, loading: false, error: '圖卡產生失敗，請改用截圖儲存，或稍後再試一次。' });
    }
  };

  const copy = async () => {
    const url = window.location.href.split('#')[0];
    const ok = await copyText(`${p.share}\n${url}\n#桌面人格診斷 #DesktopDNA`);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="px-5 pb-10 pt-[max(1.25rem,env(safe-area-inset-top))]">
      <div className="flex items-center justify-between">
        <span className="font-en text-[11px] font-semibold tracking-[0.2em] text-sub">DIAGNOSIS COMPLETE</span>
        <span className="font-en text-[11px] font-bold tracking-[0.14em]" style={{ color: p.accent }}>
          TYPE {p.no} / 04
        </span>
      </div>
      <h1 className="mt-2 text-[20px] font-bold leading-snug text-ink">
        你的桌面人格是
        <span className="block" style={{ color: p.accent }}>
          「{p.name}」
        </span>
      </h1>

      {/* exportable card */}
      <div ref={wrapRef} className="mt-5 w-full">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto"
          style={{ width: CARD_W * scale, height: CARD_H * scale }}
        >
          <div
            className="rounded-[24px] shadow-[0_2px_4px_rgba(24,24,27,0.04),0_18px_40px_-18px_rgba(24,24,27,0.25)]"
            style={{ width: CARD_W, height: CARD_H, transform: `scale(${scale})`, transformOrigin: 'top left' }}
          >
            <ResultCard ref={cardRef} type={type} persona={p} />
          </div>
        </motion.div>
      </div>

      {/* actions — not part of the exported image */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <PressButton onClick={saveCard} className="w-full gap-1.5 whitespace-nowrap px-2 text-[14px]" style={{ background: p.accent }}>
          <ImageDown size={17} strokeWidth={2} /> 儲存結果圖卡
        </PressButton>
        <PressButton variant="secondary" onClick={copy} className="w-full whitespace-nowrap px-2 text-[14px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={copied ? 'done' : 'copy'}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
              className="inline-flex items-center gap-1.5"
            >
              {copied ? <Check size={17} strokeWidth={2.4} /> : <Copy size={16} strokeWidth={2} />}
              {copied ? '已複製！' : '複製結果文案'}
            </motion.span>
          </AnimatePresence>
        </PressButton>
      </div>
      <p className="mt-2.5 text-center text-[11px] text-sub">文案已附上測驗連結，直接貼到 Threads／IG 限動就能分享</p>

      {/* deep dive */}
      <div className="mt-8">
        <p className="font-en text-[11px] font-semibold tracking-[0.2em] text-sub">DEEP DIVE</p>
        <h2 className="mt-1 text-[18px] font-bold text-ink">深度解析</h2>
        <div className="mt-4 flex flex-col gap-3">
          <Accordion icon={Lightbulb} title="你的效率盲點" en="BLIND SPOT" accent={p.accent} defaultOpen>
            {p.blindspot}
          </Accordion>
          <Accordion icon={TrendingUp} title="升級提案" en="UPGRADE PLAN" accent={p.accent}>
            <ol className="flex flex-col gap-2.5">
              {p.upgrade.map((u, i) => (
                <li key={u} className="flex gap-3">
                  <span className="font-en mt-[3px] text-[12px] font-bold" style={{ color: p.accent }}>
                    0{i + 1}
                  </span>
                  <span>{u}</span>
                </li>
              ))}
            </ol>
            <div className="mt-4 rounded-xl px-3.5 py-3" style={{ background: p.soft }}>
              <p className="text-[12px] font-bold" style={{ color: p.accent }}>
                為什麼是 {p.gear}？
              </p>
              <p className="mt-1 text-[13px] leading-[1.7] text-[#3F3F46]">{p.highlight}</p>
            </div>
          </Accordion>
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <PressButton variant="ghost" onClick={onRestart} className="text-[14px] font-medium">
          <RotateCcw size={16} strokeWidth={2} /> 重新測驗
        </PressButton>
      </div>

      <p className="mt-4 text-center text-[10px] leading-relaxed text-[#9A9AA0]">
        本網頁為羅技校園大使風格商務組申請之個人創意專案，非官方活動頁面；產品名稱與圖片版權屬 Logitech 所有。
      </p>
      <p className="mt-1.5 text-center text-[10px] font-medium leading-relaxed text-[#64646B]">
        僅限台大會研所黃俊凱申請羅技校園大使使用
      </p>

      <ExportModal
        open={modal.open}
        image={modal.image}
        loading={modal.loading}
        error={modal.error}
        accent={p.accent}
        filename={`desktop-dna-${type}.png`}
        onClose={() => setModal((m) => ({ ...m, open: false }))}
      />
    </div>
  );
}
