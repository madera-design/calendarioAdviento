/**
 * ============================================
 * COMPONENTE AdventCalendar - GRID DEL CALENDARIO
 * ============================================
 * Contenedor principal que muestra el grid de días.
 * Maneja el estado de qué días han sido abiertos.
 */

import { useState, useMemo } from 'react';
import type { CalendarDay } from '../types';
import { generateCalendarDays, DEFAULT_CONFIG } from '../utils/calendar';
import { DayCard } from './DayCard';
import { SurpriseModal } from './SurpriseModal';

/**
 * Clave para guardar el estado en localStorage
 */
const STORAGE_KEY = 'advent-calendar-opened-days';

/**
 * Obtiene los días abiertos desde localStorage
 */
function getOpenedDaysFromStorage(): Set<number> {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return new Set(Array.isArray(parsed) ? parsed : []);
    }
  } catch {
    // Si hay error, devolver set vacío
  }
  return new Set();
}

/**
 * Guarda los días abiertos en localStorage
 */
function saveOpenedDaysToStorage(openedDays: Set<number>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...openedDays]));
  } catch {
    // Silenciar errores de localStorage
  }
}

export function AdventCalendar() {
  // Generar los días del calendario (solo una vez)
  const days = useMemo(() => generateCalendarDays(DEFAULT_CONFIG), []);

  // Estado de días abiertos (persistido en localStorage)
  const [openedDays, setOpenedDays] = useState<Set<number>>(() => getOpenedDaysFromStorage());

  // Día actualmente seleccionado para mostrar en el modal
  const [selectedDay, setSelectedDay] = useState<CalendarDay | null>(null);

  /**
   * Maneja el click en un día
   */
  const handleDayClick = (day: CalendarDay) => {
    // Marcar como abierto
    const newOpenedDays = new Set(openedDays);
    newOpenedDays.add(day.day);
    setOpenedDays(newOpenedDays);
    saveOpenedDaysToStorage(newOpenedDays);

    // Mostrar modal
    setSelectedDay(day);
  };

  /**
   * Cierra el modal
   */
  const handleCloseModal = () => {
    setSelectedDay(null);
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Grid responsive del calendario */}
      {/* Móvil: 3 columnas, Tablet: 4 columnas, Desktop: 6 columnas */}
      <div className="
        grid gap-3 md:gap-4
        grid-cols-3 sm:grid-cols-4 lg:grid-cols-6
        p-4 md:p-6
      ">
        {days.map((day) => (
          <DayCard
            key={day.day}
            day={day}
            onClick={handleDayClick}
            isOpened={openedDays.has(day.day)}
          />
        ))}
      </div>

      {/* Leyenda de estados */}
      <div className="
        flex flex-wrap justify-center gap-4 md:gap-8
        mt-4 mb-8 px-4
        text-sm text-white/80
      ">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-gradient-to-br from-red-800 to-red-900 border border-red-600" />
          <span>Disponible</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-gradient-to-br from-amber-600 to-yellow-500 border border-yellow-300 shadow-[0_0_8px_rgba(255,215,0,0.5)]" />
          <span>Hoy</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-gradient-to-br from-gray-700 to-gray-800 border border-gray-600 opacity-60" />
          <span>Bloqueado</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-gradient-to-br from-green-800 to-green-900 border border-green-600" />
          <span>Abierto</span>
        </div>
      </div>

      {/* Modal de sorpresa */}
      <SurpriseModal day={selectedDay} onClose={handleCloseModal} />
    </div>
  );
}
