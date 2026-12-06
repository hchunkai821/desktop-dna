import { toPng } from 'html-to-image';

const FONT_FAMILIES = [
  'family=Noto+Sans+TC:wght@400;500;700;900',
  'family=Plus+Jakarta+Sans:wght@400;500;600;700;800',
];

const fontCssCache = new Map();

function blobToDataURL(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

/**
 * Builds an @font-face block with fonts inlined as data URLs, subset (via Google Fonts `text=`)
 * to exactly the characters on the card. Without this, the exported image falls back to the
 * default system font, especially on iOS.
 */
async function buildFontEmbedCSS(text) {
  const chars = Array.from(new Set(`${text}0123456789%·.,&`.replace(/\s/g, '')))
    .sort()
    .join('');
  if (fontCssCache.has(chars)) return fontCssCache.get(chars);

  const url = `https://fonts.googleapis.com/css2?${FONT_FAMILIES.join('&')}&text=${encodeURIComponent(chars)}&display=block`;
  let css = await (await fetch(url)).text();
  const fontUrls = [...new Set([...css.matchAll(/url\((https:[^)]+)\)/g)].map((m) => m[1]))];
  const dataUrls = await Promise.all(
    fontUrls.map(async (u) => blobToDataURL(await (await fetch(u)).blob()))
  );
  fontUrls.forEach((u, i) => {
    css = css.split(u).join(dataUrls[i]);
  });
  fontCssCache.set(chars, css);
  return css;
}

export async function exportCardToPng(node) {
  if (document.fonts?.ready) await document.fonts.ready;

  let fontEmbedCSS;
  try {
    fontEmbedCSS = await buildFontEmbedCSS(node.innerText || node.textContent || '');
  } catch {
    fontEmbedCSS = undefined;
  }

  const options = {
    pixelRatio: 2,
    cacheBust: true,
    backgroundColor: '#FFFFFF',
    width: node.offsetWidth,
    height: node.offsetHeight,
    style: { transform: 'none', margin: '0' },
    ...(fontEmbedCSS ? { fontEmbedCSS } : { skipFonts: true }),
  };

  // Safari often draws fonts and images only on the second pass, so render twice.
  await toPng(node, options);
  return toPng(node, options);
}

export async function dataUrlToFile(dataUrl, filename) {
  const blob = await (await fetch(dataUrl)).blob();
  return new File([blob], filename, { type: 'image/png' });
}
