import { forwardRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Badge, { GearIllustration } from './Badge.jsx';

export const CARD_W = 360;
export const CARD_H = 450; // 4:5

const EN = { fontFamily: '"Plus Jakarta Sans", "Noto Sans TC", sans-serif' };

/**
 * The exportable persona card. Fixed at 360×450 so the PNG always comes out the same size;
 * the parent scales it down on narrow screens.
 * Drop a product photo at public/images/<type>.png (mx / pebble / ergo / pop) and it replaces the line drawing.
 */
const ResultCard = forwardRef(function ResultCard({ type, persona: p }, ref) {
  const [photoOk, setPhotoOk] = useState(false);
  const photo = `${import.meta.env.BASE_URL}images/${type}.png`;

  useEffect(() => {
    let alive = true;
    setPhotoOk(false);
    const img = new Image();
    img.onload = () => alive && img.naturalWidth > 0 && setPhotoOk(true);
    img.src = photo;
    return () => {
      alive = false;
    };
  }, [photo]);

  return (
    <div
      ref={ref}
      className="relative flex flex-col overflow-hidden bg-white text-ink"
      style={{
        width: CARD_W,
        height: CARD_H,
        padding: '20px 22px 16px',
        borderRadius: 24,
        border: '1px solid #E5E4DF',
        fontFamily: '"Noto Sans TC", sans-serif',
      }}
    >
      {/* corner accent */}
      <div
        className="pointer-events-none absolute"
        style={{ right: -60, top: -60, width: 170, height: 170, borderRadius: '50%', background: p.soft, opacity: 0.7 }}
      />

      {/* header */}
      <div className="relative flex items-center justify-between" style={{ fontSize: 9, letterSpacing: '0.08em', color: '#64646B', whiteSpace: 'nowrap', gap: 8 }}>
        <span style={{ ...EN, fontWeight: 700 }}>
          LOGI STYLE &amp; BUSINESS <span style={{ fontFamily: '"Noto Sans TC", sans-serif', fontWeight: 500 }}>· 桌面人格報告</span>
        </span>
        <span style={{ ...EN, fontWeight: 800, color: p.accent, flexShrink: 0 }}>NO. {p.no}</span>
      </div>
      <div className="relative" style={{ height: 1, background: '#E5E4DF', marginTop: 10 }} />

      {/* title + badge */}
      <div className="relative flex items-center justify-between" style={{ marginTop: 12, gap: 10 }}>
        <div style={{ minWidth: 0, flex: 1 }}>
          <p style={{ ...EN, fontSize: 9, fontWeight: 600, letterSpacing: '0.2em', color: '#64646B' }}>YOUR DESKTOP DNA</p>
          <h2 style={{ fontSize: 22, fontWeight: 900, lineHeight: 1.3, marginTop: 4, letterSpacing: '-0.01em', whiteSpace: 'nowrap' }}>{p.name}</h2>
          <p style={{ ...EN, fontSize: 10, fontWeight: 700, letterSpacing: '0.2em', color: p.accent, marginTop: 3 }}>{p.en}</p>
        </div>
        <div style={{ flexShrink: 0 }}>
          <Badge type={type} accent={p.accent} soft={p.soft} mid={p.mid} size={58} />
        </div>
      </div>

      {/* quote */}
      <div
        className="relative"
        style={{ marginTop: 12, background: p.soft, borderRadius: 14, padding: '10px 14px 10px 30px', fontSize: 12.5, lineHeight: 1.6, fontWeight: 500 }}
      >
        <span style={{ ...EN, position: 'absolute', left: 11, top: 4, fontSize: 26, fontWeight: 800, color: p.accent, lineHeight: 1 }}>“</span>
        {p.quote}
      </div>

      {/* stats */}
      <div className="relative flex flex-col" style={{ marginTop: 12, gap: 9 }}>
        {p.stats.map((s, i) => (
          <div key={s.label}>
            <div className="flex items-baseline justify-between" style={{ fontSize: 11.5, fontWeight: 500 }}>
              <span>
                {s.label}
                <span style={{ ...EN, fontSize: 8.5, fontWeight: 600, letterSpacing: '0.14em', color: '#A1A1A8', marginLeft: 6 }}>{s.en}</span>
              </span>
              <span style={{ ...EN, fontSize: 12, fontWeight: 800, color: p.accent }}>{s.value}%</span>
            </div>
            <div style={{ height: 5, borderRadius: 99, background: '#EFEEEA', marginTop: 4, overflow: 'hidden' }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${s.value}%` }}
                transition={{ duration: 0.9, delay: 0.25 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                style={{ height: '100%', borderRadius: 99, background: p.accent }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* gear */}
      <div
        className="relative flex items-center"
        style={{ marginTop: 12, border: '1px solid #E5E4DF', borderRadius: 16, padding: 10, gap: 12, background: '#FFFFFF' }}
      >
        <div
          className="flex shrink-0 items-center justify-center overflow-hidden"
          style={{ width: photoOk ? 112 : 60, height: 68, borderRadius: 12, background: p.soft, padding: photoOk ? '6px 7px' : 0 }}
        >
          {photoOk ? (
            <img src={photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          ) : (
            <GearIllustration type={type} accent={p.accent} mid={p.mid} size={52} />
          )}
        </div>
        <div style={{ minWidth: 0 }}>
          <p style={{ fontSize: 9, fontWeight: 500, color: '#64646B', whiteSpace: 'nowrap' }}>
            命定裝備 <span style={{ ...EN, letterSpacing: '0.14em', fontWeight: 700 }}>· LOGITECH</span>
          </p>
          <p style={{ fontSize: 12.5, fontWeight: 700, lineHeight: 1.35, marginTop: 2 }}>{p.gear.replace(/^Logitech\s+/, '')}</p>
          <p style={{ fontSize: 10.5, lineHeight: 1.5, color: '#64646B', marginTop: 2 }}>{p.gearShort}</p>
        </div>
      </div>

      {/* footer */}
      <div className="relative mt-auto flex items-center justify-between" style={{ fontSize: 9, color: '#9A9AA0', whiteSpace: 'nowrap', gap: 8 }}>
        <span>測出你的桌面人格 · 風格商務組創意企劃</span>
        <span style={{ ...EN, fontWeight: 700, letterSpacing: '0.12em' }}>DESKTOP DNA</span>
      </div>
    </div>
  );
});

export default ResultCard;
