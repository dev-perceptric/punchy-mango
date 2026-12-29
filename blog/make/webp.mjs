// Turns a picture into WebP or JPEG with the browser that's already here, so nothing has to be installed.
import { writeFileSync } from 'node:fs';
export const open = async (browser) => {
  const page = await browser.newPage();
  const convert = async (picture, w, h, out, quality, least = 0, type = 'image/png') => {
    const made = await page.evaluate(async ([src, w, h, quality, least, kind]) => {
      const i = new Image(); i.src = src; await i.decode(); if (i.naturalWidth < least && !src.includes('svg+xml')) return null;
      const c = Object.assign(document.createElement('canvas'), { width: w, height: h }); const g = c.getContext('2d'); g.imageSmoothingQuality = 'high';
      const iw = i.naturalWidth || w; const ih = i.naturalHeight || h; const k = Math.min(w / iw, h / ih); g.drawImage(i, (w - iw * k) / 2, (h - ih * k) / 2, iw * k, ih * k);
      return c.toDataURL(kind, quality).split(',')[1];
    }, [`data:${type};base64,${picture.toString('base64')}`, w, h, quality, least, out.endsWith('.jpg') ? 'image/jpeg' : 'image/webp']);
    if (made) writeFileSync(out, Buffer.from(made, 'base64')); return Boolean(made);
  };
  return { toWebp: convert };
};
