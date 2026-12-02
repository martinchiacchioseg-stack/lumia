import React from 'react';
import {
  BRAND_NAME,
  BRAND_FULL_NAME,
  BRAND_ALT_TEXT,
  BRAND_COLORS,
  BRAND_LOGO_PATH,
  BRAND_LOGO_WHITE_PATH,
  BRAND_LOGO_MONO_PATH,
  BRAND_ICON_PATH,
  BRAND_ICON_WHITE_PATH
} from '../../config/brand';

/**
 * Componente Oficial de Identidad Visual (consumiendo exclusivamente src/config/brand.js)
 *
 * Variantes soportadas:
 * - variant="full": Logotipo horizontal completo (isotipo + nombre + subtítulo)
 * - variant="mini-brand" / "mini-lumia": Isotipo + sigla
 * - variant="mini-text": Isotipo + subtítulo completo
 * - variant="icon-only": Isotipo cuadrado (corazón outline con huella centrada)
 * - variant="white": Logotipo horizontal blanco para fondos oscuros/naranja
 * - variant="mono": Logotipo monocromático para impresión
 */
export function Logo({
  variant = 'full',
  background = 'transparent',
  size = 'md',
  className = '',
  alt = BRAND_ALT_TEXT,
  priority = false
}) {
  const sizeClasses = {
    sm: variant === 'icon-only' ? 'w-8 h-8' : 'h-8',
    md: variant === 'icon-only' ? 'w-10 h-10' : 'h-11 sm:h-12',
    lg: variant === 'icon-only' ? 'w-16 h-16' : 'h-16 sm:h-20',
    xl: variant === 'icon-only' ? 'w-24 h-24' : 'h-24 sm:h-28',
    '2xl': variant === 'icon-only' ? 'w-36 h-36' : 'h-28 sm:h-36 md:h-40',
  };

  const bgClasses = background === 'white' ? 'bg-white px-3 py-2 rounded-2xl shadow-sm' : '';
  const isWhiteOnDark = background === 'dark' || variant === 'white';

  // 1. VARIANTE ICON-ONLY (Referencia directa a BRAND_ICON_PATH)
  if (variant === 'icon-only') {
    const iconSrc = background === 'dark' ? BRAND_ICON_WHITE_PATH : BRAND_ICON_PATH;
    return (
      <div className={`inline-flex items-center justify-center shrink-0 ${sizeClasses[size] || sizeClasses.md} ${bgClasses} ${className}`}>
        <img
          src={iconSrc}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  // 2. VARIANTE COMPACTA (Isotipo + sigla)
  if (variant === 'mini-brand' || variant === 'mini-lumia') {
    return (
      <div className={`inline-flex items-center gap-2 ${bgClasses} ${className}`}>
        <img
          src={isWhiteOnDark ? BRAND_ICON_WHITE_PATH : BRAND_ICON_PATH}
          alt={alt}
          className="h-7 w-7 object-contain shrink-0"
        />
        <span
          className="font-extrabold tracking-tight"
          style={{
            color: isWhiteOnDark ? BRAND_COLORS.white : BRAND_COLORS.primary,
            fontSize: size === 'sm' ? '1.1rem' : size === 'lg' ? '1.8rem' : size === 'xl' ? '2.4rem' : '1.4rem'
          }}
        >
          {BRAND_NAME}
        </span>
      </div>
    );
  }

  // 3. VARIANTE MONOCROMÁTICA / BLANCA / FULL (Referencia directa a BRAND_LOGO_*)
  const imageSrc =
    variant === 'mono'
      ? BRAND_LOGO_MONO_PATH
      : isWhiteOnDark
      ? BRAND_LOGO_WHITE_PATH
      : BRAND_LOGO_PATH;

  return (
    <img
      src={imageSrc}
      alt={alt || `${BRAND_NAME} - ${BRAND_FULL_NAME}`}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className={`object-contain ${sizeClasses[size] || sizeClasses.md} ${bgClasses} ${className}`}
    />
  );
}

export default Logo;
