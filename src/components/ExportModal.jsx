import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Hand, Share2, X } from 'lucide-react';
import PressButton from './PressButton.jsx';
import { dataUrlToFile } from '../lib/exportCard.js';

/** Preview of the exported card, so iOS Safari / Threads / IG in-app browsers can long-press to save it. */
export default function ExportModal({ open, image, loading, error, filename, accent, onClose }) {
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    if (!image || !navigator.canShare) return setCanShare(false);
    let alive = true;
    dataUrlToFile(image, filename)
      .then((f) => alive && setCanShare(navigator.canShare({ files: [f] })))
      .catch(() => alive && setCanShare(false));
    return () => {
      alive = false;
    };
  }, [image, filename]);

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const download = () => {
    const a = document.createElement('a');
    a.href = image;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const share = async () => {
    try {
      const file = await dataUrlToFile(image, filename);
      await navigator.share({ files: [file], title: '我的桌面人格報告' });
    } catch {
      /* user cancelled */
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#18181B]/55 backdrop-blur-[3px] sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="儲存結果圖卡"
            className="relative max-h-[94dvh] w-full max-w-[430px] overflow-y-auto rounded-t-[28px] bg-mist px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 sm:rounded-[28px]"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-line sm:hidden" />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-en text-[10px] font-semibold tracking-[0.2em] text-sub">EXPORT · PNG</p>
                <h3 className="text-[17px] font-bold text-ink">你的桌面人格圖卡</h3>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={onClose}
                aria-label="關閉"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-ink"
              >
                <X size={16} strokeWidth={2} />
              </motion.button>
            </div>

            <div className="mt-4 flex min-h-[300px] items-center justify-center">
              {loading && (
                <div className="flex flex-col items-center gap-3 py-16 text-sub">
                  <motion.span
                    className="h-7 w-7 rounded-full border-2 border-line"
                    style={{ borderTopColor: accent }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                  />
                  <span className="text-[13px]">正在產生高畫質圖卡…</span>
                </div>
              )}
              {!loading && error && <p className="py-16 text-center text-[13px] text-sub">{error}</p>}
              {!loading && image && (
                <img
                  src={image}
                  alt="我的桌面人格圖卡"
                  className="save-img card-shadow block h-auto w-full max-w-[360px] rounded-[20px]"
                />
              )}
            </div>

            {!loading && image && (
              <>
                <p className="mt-4 flex items-center justify-center gap-1.5 text-[13px] font-medium text-ink">
                  <Hand size={15} strokeWidth={1.8} />
                  手機用戶：長按上方圖片，即可「儲存到照片」
                </p>
                <div className={`mt-4 grid gap-3 ${canShare ? 'grid-cols-2' : 'grid-cols-1'}`}>
                  {canShare && (
                    <PressButton variant="secondary" onClick={share} className="w-full">
                      <Share2 size={17} strokeWidth={2} /> 分享／存相簿
                    </PressButton>
                  )}
                  <PressButton onClick={download} className="w-full" style={{ background: accent }}>
                    <Download size={17} strokeWidth={2} /> 下載 PNG
                  </PressButton>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
