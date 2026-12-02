/**
 * Configuración centralizada de marca para funciones Serverless (Node.js)
 */

export const BRAND_NAME =
  process.env.VITE_BRAND_NAME || process.env.BRAND_NAME || 'RUMA';

export const BRAND_FULL_NAME =
  process.env.VITE_BRAND_FULL_NAME ||
  process.env.BRAND_FULL_NAME ||
  'Registro Único de Mascotas y Adopciones';

export const BRAND_ASSISTANT_NAME =
  process.env.VITE_BRAND_ASSISTANT_NAME ||
  process.env.BRAND_ASSISTANT_NAME ||
  'Patita Aliada';

export const BRAND_STORAGE_PREFIX =
  process.env.VITE_BRAND_STORAGE_PREFIX ||
  process.env.BRAND_STORAGE_PREFIX ||
  'ruma';

export const PUBLIC_BASE_URL = (
  process.env.VITE_PUBLIC_BASE_URL ||
  process.env.PUBLIC_BASE_URL ||
  'https://lumia-eosin.vercel.app'
).replace(/\/+$/, '');

export const WEBAUTHN_RP_NAME = `${BRAND_NAME} — Gestión de Rescates y Adopciones`;
