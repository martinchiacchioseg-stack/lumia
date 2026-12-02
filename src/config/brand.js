/**
 * CONFIGURACIÓN CENTRALIZADA DE MARCA (WHITE-LABEL)
 *
 * Para renombrar la plataforma, cambiar el dominio o reemplazar el logotipo:
 * 1. Definí las variables VITE_BRAND_* en el entorno (.env o Vercel) o editá los defaults aquí.
 * 2. Reemplazá los archivos en public/brand/ (logo.svg, logo-white.svg, logo-mono.svg, icon.svg)
 *    sin modificar ningún componente.
 */

const env = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};

export const BRAND_NAME = env.VITE_BRAND_NAME || 'RUMA';
export const BRAND_FULL_NAME =
  env.VITE_BRAND_FULL_NAME || 'Registro Único de Mascotas y Adopciones';
export const BRAND_DISPLAY_TITLE = `${BRAND_NAME} — ${BRAND_FULL_NAME}`;
export const BRAND_ALT_TEXT = `${BRAND_NAME} - ${BRAND_FULL_NAME}`;

export const BRAND_TAGLINE =
  env.VITE_BRAND_TAGLINE || 'Sistema Nacional de Gestión para Rescatistas';
export const BRAND_DOCUMENT_TITLE =
  env.VITE_BRAND_DOCUMENT_TITLE || 'Libreta Única';
export const BRAND_ASSISTANT_NAME =
  env.VITE_BRAND_ASSISTANT_NAME || 'Patita Aliada';

export const PUBLIC_BASE_URL = (
  env.VITE_PUBLIC_BASE_URL ||
  env.VITE_BRAND_DOMAIN ||
  'https://lumia-eosin.vercel.app'
).replace(/\/+$/, '');

export const BRAND_DOMAIN = PUBLIC_BASE_URL;

export const BRAND_STORAGE_PREFIX =
  env.VITE_BRAND_STORAGE_PREFIX || 'ruma';

// Rutas únicas centralizadas de identidad visual (reemplazables en public/brand/)
export const BRAND_LOGO_PATH =
  env.VITE_BRAND_LOGO_PATH || '/brand/logo.png';
export const BRAND_LOGO_WHITE_PATH =
  env.VITE_BRAND_LOGO_WHITE_PATH || '/brand/logo-white.svg';
export const BRAND_LOGO_MONO_PATH =
  env.VITE_BRAND_LOGO_MONO_PATH || '/brand/logo-mono.svg';
export const BRAND_ICON_PATH =
  env.VITE_BRAND_ICON_PATH || '/brand/icon.png';
export const BRAND_ICON_WHITE_PATH =
  env.VITE_BRAND_ICON_WHITE_PATH || '/brand/icon-white.svg';

// Paleta corporativa oficial (#C94A2A Terracota Vívido)
export const BRAND_COLORS = {
  primary: '#C94A2A',
  primaryHover: '#B53D1F',
  primaryLight: '#FAF0ED',
  primarySoft: '#F5DDD6',
  dark: '#2B2321',
  textMuted: '#6E625F',
  white: '#FFFFFF',
};

export const BRAND_LEGAL_FOOTER = `${BRAND_NAME} • Plataforma Nacional Protegida bajo Ley 25.326 de Protección de Datos Personales`;

/**
 * URL pública del portal de adopciones y noticias
 */
export function getPortalUrl() {
  return `${PUBLIC_BASE_URL}/?portal=adopciones`;
}

/**
 * URL pública de verificación para QR y credencial
 */
export function getVerificationUrl(codigo = 'SIN-COD') {
  return `${PUBLIC_BASE_URL}/verificar/${encodeURIComponent(codigo)}`;
}

/**
 * Host legible para mostrar debajo del QR impreso (ej: lumia-eosin.vercel.app/verificar)
 */
export function getVerifyDisplayPath() {
  const host = PUBLIC_BASE_URL.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
  return `${host}/verificar`;
}

/**
 * Construye una clave de almacenamiento prefijada con BRAND_STORAGE_PREFIX
 */
export function getStorageKey(suffix) {
  return `${BRAND_STORAGE_PREFIX}_${suffix}`;
}

/**
 * Reemplaza únicamente menciones de la marca anterior al presentar textos
 * históricos guardados en base de datos sin alterar URLs ni el resto del texto.
 */
export function formatBrandText(text) {
  if (!text || typeof text !== 'string') return text;
  return text
    .replace(/Libreta Única de Mascotas, Informes y Adopciones/gi, BRAND_FULL_NAME)
    .replace(/Libreta Unica de Mascotas, Informes y Adopciones/gi, BRAND_FULL_NAME)
    .replace(/\bLUMIA\b(?![.-](?:eosin|vercel|ar))/g, BRAND_NAME);
}
