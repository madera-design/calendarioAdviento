/**
 * ============================================
 * COMPONENTE DayCard - CASILLA DEL CALENDARIO
 * ============================================
 * Representa cada día/casilla del calendario de adviento.
 * Maneja tres estados visuales: pasado, hoy y futuro.
 */

import type { CalendarDay, DayStatus } from '../types';

interface DayCardProps {
  day: CalendarDay;
  onClick: (day: CalendarDay) => void;
  isOpened: boolean;
}

/**
 * Obtiene las clases CSS según el estado del día.
 * - Pasado: estilo normal, completamente accesible
 * - Hoy: destacado con animación glow y borde especial
 * - Futuro: deshabilitado con baja opacidad
 */
function getStatusClasses(status: DayStatus, isOpened: boolean): string {
  const baseClasses = `
    relative w-full aspect-square rounded-xl
    flex flex-col items-center justify-center
    transition-all duration-300 ease-out
    border-2 cursor-pointer
    font-bold text-2xl md:text-3xl
  `;

  // Clases específicas según estado
  const statusClasses: Record<DayStatus, string> = {
    past: `
      ${isOpened
        ? 'bg-gradient-to-br from-green-800 to-green-900 border-green-600 text-green-300'
        : 'bg-gradient-to-br from-red-800 to-red-900 border-red-600 hover:border-gold-400 hover:scale-105 text-white'
      }
      shadow-lg hover:shadow-xl
    `,
    today: `
      bg-gradient-to-br from-amber-600 via-yellow-500 to-amber-600
      border-yellow-300 text-white
      shadow-[0_0_20px_rgba(255,215,0,0.6)]
      hover:scale-105 hover:shadow-[0_0_30px_rgba(255,215,0,0.8)]
      animate-[glow_2s_ease-in-out_infinite]
    `,
    future: `
      bg-gradient-to-br from-gray-700 to-gray-800
      border-gray-600 text-gray-400
      opacity-60 cursor-not-allowed
    `,
  };

  return `${baseClasses} ${statusClasses[status]}`;
}

/**
 * Obtiene el icono decorativo según el estado
 */
function getStatusIcon(status: DayStatus, isOpened: boolean): string {
  if (status === 'future') return '🔒';
  if (isOpened) return '✨';
  if (status === 'today') return '🎄';
  return '🎁';
}

export function DayCard({ day, onClick, isOpened }: DayCardProps) {
  const handleClick = () => {
    // Solo permitir click si no es día futuro
    if (day.status !== 'future') {
      onClick(day);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <button
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      disabled={day.status === 'future'}
      className={getStatusClasses(day.status, isOpened)}
      aria-label={`Día ${day.day}${day.status === 'future' ? ' - bloqueado' : ''}${isOpened ? ' - ya abierto' : ''}`}
      role="button"
      tabIndex={day.status === 'future' ? -1 : 0}
    >
      {/* Decoración de esquina superior */}
      <div className="absolute top-1 right-1 text-sm opacity-80">
        {getStatusIcon(day.status, isOpened)}
      </div>

      {/* Número del día */}
      <span className="relative z-10 drop-shadow-lg">
        {day.day}
      </span>

      {/* Indicador de estado "hoy" */}
      {day.status === 'today' && !isOpened && (
        <span className="absolute bottom-1 text-xs text-yellow-100 font-normal animate-pulse">
          ¡Ábrelo!
        </span>
      )}

      {/* Decoración de nieve para días accesibles */}
      {day.status !== 'future' && !isOpened && (
        <div className="absolute inset-0 overflow-hidden rounded-xl pointer-events-none">
          <div className="absolute -top-1 left-1/4 w-2 h-2 bg-white/30 rounded-full" />
          <div className="absolute -top-0.5 right-1/3 w-1.5 h-1.5 bg-white/20 rounded-full" />
          <div className="absolute top-1 left-1/2 w-1 h-1 bg-white/25 rounded-full" />
        </div>
      )}

      {/* Efecto de brillo para el día de hoy */}
      {day.status === 'today' && (
        <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none">
          <div
            className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent"
            style={{
              animation: 'shimmer 2s infinite',
            }}
          />
        </div>
      )}

      {/* Estilo CSS para la animación shimmer */}
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%) rotate(45deg); }
          100% { transform: translateX(100%) rotate(45deg); }
        }
      `}</style>
    </button>
  );
}
