import {
  BRAND_LOGO_PATH,
  BRAND_LOGO_WHITE_PATH,
  BRAND_LOGO_MONO_PATH,
} from '../config/brand.js';

const logoCache = new Map();

/**
 * Carga dinámicamente el logotipo desde public/brand/ (SVG o PNG)
 * y lo rasteriza en alta resolución en un DataURL PNG para jsPDF.
 * Así, al reemplazar public/brand/logo.svg por otro diseño, los PDFs se actualizan solos.
 */
export async function loadPdfBrandLogo(variant = 'color') {
  const path =
    variant === 'white'
      ? BRAND_LOGO_WHITE_PATH
      : variant === 'mono'
      ? BRAND_LOGO_MONO_PATH
      : BRAND_LOGO_PATH;

  if (logoCache.has(path)) {
    return logoCache.get(path);
  }

  if (typeof window === 'undefined' || typeof Image === 'undefined') {
    return null;
  }

  try {
    const result = await new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const naturalW = img.naturalWidth || 440;
          const naturalH = img.naturalHeight || 110;
          const targetW = 880;
          const targetH = Math.round((targetW * naturalH) / naturalW);

          const canvas = document.createElement('canvas');
          canvas.width = targetW;
          canvas.height = targetH;
          const ctx = canvas.getContext('2d');
          ctx.clearRect(0, 0, targetW, targetH);
          ctx.drawImage(img, 0, 0, targetW, targetH);

          resolve({
            dataUrl: canvas.toDataURL('image/png'),
            aspectRatio: naturalW / naturalH,
          });
        } catch {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = path;
    });

    if (result) {
      logoCache.set(path, result);
    }
    return result;
  } catch {
    return null;
  }
}

/**
 * Inserta el logotipo manteniendo su relación de aspecto dentro de (maxWidthMm x maxHeightMm).
 */
export function addProportionalBrandLogo(doc, logoAsset, x, y, maxWidthMm, maxHeightMm) {
  if (!logoAsset?.dataUrl) return false;
  try {
    const ratio = logoAsset.aspectRatio || 4;
    let drawW = maxWidthMm;
    let drawH = drawW / ratio;
    if (drawH > maxHeightMm) {
      drawH = maxHeightMm;
      drawW = drawH * ratio;
    }
    const offsetY = y + (maxHeightMm - drawH) / 2;
    doc.addImage(logoAsset.dataUrl, 'PNG', x, offsetY, drawW, drawH, undefined, 'FAST');
    return true;
  } catch {
    return false;
  }
}
