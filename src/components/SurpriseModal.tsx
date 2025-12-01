/**
 * ============================================
 * COMPONENTE SurpriseModal - MODAL DE SORPRESA
 * ============================================
 * Muestra el contenido de la sorpresa al abrir un día.
 * Adapta su diseño según el tipo de contenido (canción, mensaje o cupón).
 */

import { useEffect, useCallback } from 'react';
import type { CalendarDay, SongContent, MessageContent, CouponContent } from '../types';
import { getContentTypeDisplay } from '../utils/calendar';

interface SurpriseModalProps {
  day: CalendarDay | null;
  onClose: () => void;
}

/**
 * Renderiza el contenido de una canción
 */
function SongSurprise({ content }: { content: SongContent }) {
  return (
    <div className="text-center space-y-6 py-4">
      <div className="text-7xl animate-bounce">{content.emoji}</div>
      <div className="space-y-2">
        <h3 className="text-2xl md:text-3xl font-bold text-white">
          {content.title}
        </h3>
        <p className="text-lg md:text-xl text-green-200">
          {content.artist}
        </p>
      </div>
      <div className="pt-2">
        <a
          href={content.url}
          target="_blank"
          rel="noopener noreferrer"
          className="
            inline-flex items-center gap-3 px-8 py-4
            bg-gradient-to-r from-red-600 to-red-700
            hover:from-red-500 hover:to-red-600
            text-white text-lg font-bold rounded-full
            transition-all duration-300
            hover:scale-105 hover:shadow-lg
            shadow-md
          "
        >
          <span>Escuchar ahora</span>
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
          </svg>
        </a>
      </div>
    </div>
  );
}

/**
 * Renderiza el contenido de un mensaje
 */
function MessageSurprise({ content }: { content: MessageContent }) {
  return (
    <div className="text-center space-y-6 py-4">
      <div className="text-7xl">{content.emoji}</div>
      <blockquote className="relative px-8 py-6">
        <span className="absolute top-0 left-4 text-7xl text-red-300/30 font-serif leading-none">"</span>
        <p className="text-xl md:text-2xl text-white leading-relaxed italic px-4">
          {content.text}
        </p>
        <span className="absolute bottom-0 right-4 text-7xl text-red-300/30 font-serif leading-none">"</span>
      </blockquote>
      {content.author && (
        <p className="text-green-200 mt-2">— {content.author}</p>
      )}
    </div>
  );
}

/**
 * Renderiza el contenido de un cupón
 */
function CouponSurprise({ content }: { content: CouponContent }) {
  return (
    <div className="text-center space-y-6 py-4">
      <div className="text-7xl animate-pulse">{content.emoji}</div>

      {/* Diseño de cupón con bordes decorativos */}
      <div className="
        relative bg-gradient-to-br from-amber-100 to-amber-50
        rounded-xl p-6 md:p-8 mx-2
        border-4 border-dashed border-amber-400
        shadow-inner
      ">
        {/* Círculos decorativos de los lados (efecto ticket) */}
        <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-green-900 rounded-full" />
        <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-green-900 rounded-full" />

        <div className="text-amber-800 space-y-3">
          <p className="text-sm uppercase tracking-wider font-medium">Cupón especial</p>
          <h3 className="text-xl md:text-2xl font-bold">
            {content.title}
          </h3>
          <p className="text-amber-700 text-base md:text-lg">
            {content.description}
          </p>
        </div>

        {/* Línea punteada inferior */}
        <div className="mt-6 pt-4 border-t-2 border-dashed border-amber-300">
          <p className="text-xs text-amber-600 uppercase tracking-widest">
            Sin fecha de caducidad · Canjeable en cualquier momento
          </p>
        </div>
      </div>
    </div>
  );
}

export function SurpriseModal({ day, onClose }: SurpriseModalProps) {
  // Cerrar modal con tecla Escape
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    }
  }, [onClose]);

  useEffect(() => {
    if (day) {
      document.addEventListener('keydown', handleKeyDown);
      // Prevenir scroll del body cuando el modal está abierto
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [day, handleKeyDown]);

  if (!day) return null;

  const { content } = day;
  const typeDisplay = getContentTypeDisplay(content.type);

  return (
    <div
      className="
        fixed inset-0 z-50
        flex items-center justify-center p-4
        modal-backdrop bg-black/60
        animate-[fadeIn_0.3s_ease-out]
      "
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="
          relative w-full max-w-lg
          bg-gradient-to-br from-green-800 via-green-900 to-green-950
          rounded-2xl shadow-2xl
          border-4 border-amber-500/50
          overflow-hidden
          animate-[scaleIn_0.3s_ease-out]
        "
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header con decoración */}
        <div className="
          bg-gradient-to-r from-red-700 via-red-600 to-red-700
          py-4 px-6
          border-b-4 border-amber-500/30
        ">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{typeDisplay.icon}</span>
              <span className="text-white font-bold">{typeDisplay.label}</span>
            </div>
            <span className="
              bg-white/20 px-3 py-1 rounded-full
              text-white text-sm font-bold
            ">
              Día {day.day}
            </span>
          </div>
        </div>

        {/* Contenido principal */}
        <div className="p-8 md:p-10 min-h-[280px] flex items-center justify-center">
          <div className="w-full">
            {content.type === 'song' && <SongSurprise content={content} />}
            {content.type === 'message' && <MessageSurprise content={content} />}
            {content.type === 'coupon' && <CouponSurprise content={content} />}
          </div>
        </div>

        {/* Footer con botón de cerrar */}
        <div className="p-4 bg-black/20 border-t border-white/10">
          <button
            onClick={onClose}
            className="
              w-full py-3 px-6
              bg-gradient-to-r from-amber-500 to-amber-600
              hover:from-amber-400 hover:to-amber-500
              text-green-900 font-bold rounded-lg
              transition-all duration-300
              hover:scale-[1.02] hover:shadow-lg
            "
          >
            Cerrar
          </button>
        </div>

        {/* Decoraciones de esquinas */}
        <div className="absolute top-0 left-0 text-4xl opacity-20 -translate-x-2 -translate-y-2">❄️</div>
        <div className="absolute top-0 right-0 text-4xl opacity-20 translate-x-2 -translate-y-2">🎄</div>
        <div className="absolute bottom-0 left-0 text-4xl opacity-20 -translate-x-2 translate-y-2">🎁</div>
        <div className="absolute bottom-0 right-0 text-4xl opacity-20 translate-x-2 translate-y-2">⭐</div>
      </div>
    </div>
  );
}
