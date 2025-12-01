/**
 * ============================================
 * UTILIDADES DEL CALENDARIO DE ADVIENTO
 * ============================================
 * Contiene la lógica de fechas, estados de días y asignación de contenido.
 */

import type { CalendarDay, DayStatus, SurpriseContent, CalendarConfig } from '../types';
import { songs, messages, coupons } from '../data/surprises';

/**
 * Configuración por defecto del calendario.
 *
 * MODO DE PRUEBA:
 * - Para probar fuera de diciembre, cambia `activeMonth` a otro mes (0-11)
 * - Para forzar un día específico, establece `forceDay` (1-25)
 * - Ejemplo para probar como si fuera 15 de diciembre:
 *   { ...DEFAULT_CONFIG, forceDay: 15 }
 */
export const DEFAULT_CONFIG: CalendarConfig = {
  totalDays: 24,        // 24 días de adviento (1-24 de diciembre)
  activeMonth: 11,      // Diciembre (los meses van de 0 a 11)
  // forceDay: 15,      // Descomenta para forzar un día específico para testing
};

/**
 * Genera una semilla numérica basada en el año actual.
 * Esto asegura que la asignación de contenido sea consistente durante todo
 * el año pero cambie cada año nuevo.
 *
 * @param year - Año para generar la semilla
 * @returns Número usado como semilla para aleatorización
 */
function generateYearSeed(year: number): number {
  // Usamos el año multiplicado por un número primo para mejor distribución
  return year * 2654435761;
}

/**
 * Algoritmo de mezcla seeded (Mulberry32).
 * Permite obtener resultados "aleatorios" pero reproducibles con la misma semilla.
 *
 * @param seed - Semilla inicial
 * @returns Función generadora de números pseudoaleatorios
 */
function seededRandom(seed: number): () => number {
  return function() {
    let t = seed += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

/**
 * Mezcla un array de forma "aleatoria" usando Fisher-Yates con semilla.
 * El resultado es consistente para la misma semilla.
 *
 * @param array - Array a mezclar
 * @param random - Función generadora de números aleatorios
 * @returns Nuevo array mezclado
 */
function shuffleArray<T>(array: T[], random: () => number): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Asigna contenido a cada día del calendario de forma aleatoria pero balanceada.
 * Garantiza diversidad de tipos (no todos serán canciones, por ejemplo).
 *
 * LÓGICA DE DISTRIBUCIÓN:
 * - Se distribuyen los tipos de manera equitativa
 * - Con 24 días: ~8 de cada tipo
 * - Se mezclan aleatoriamente pero con semilla basada en el año
 *
 * @param totalDays - Número total de días del calendario
 * @param year - Año actual (para la semilla)
 * @returns Array de contenidos asignados a cada día
 */
function assignContentToDays(totalDays: number, year: number): SurpriseContent[] {
  const random = seededRandom(generateYearSeed(year));

  // Preparar arrays de contenido con su tipo
  const allSongs = songs.map(s => ({ ...s, type: 'song' as const }));
  const allMessages = messages.map(m => ({ ...m, type: 'message' as const }));
  const allCoupons = coupons.map(c => ({ ...c, type: 'coupon' as const }));

  // Mezclar cada tipo individualmente
  const shuffledSongs = shuffleArray(allSongs, random);
  const shuffledMessages = shuffleArray(allMessages, random);
  const shuffledCoupons = shuffleArray(allCoupons, random);

  // Calcular cuántos de cada tipo necesitamos para distribución equitativa
  const perType = Math.floor(totalDays / 3);
  const remainder = totalDays % 3;

  // Tomar la cantidad necesaria de cada tipo
  const selectedContent: SurpriseContent[] = [
    ...shuffledSongs.slice(0, perType + (remainder > 0 ? 1 : 0)),
    ...shuffledMessages.slice(0, perType + (remainder > 1 ? 1 : 0)),
    ...shuffledCoupons.slice(0, perType),
  ];

  // Mezclar todo junto para que no estén agrupados por tipo
  return shuffleArray(selectedContent, random);
}

/**
 * Determina el estado de un día basándose en la fecha actual.
 *
 * ESTADOS:
 * - 'past': Días anteriores al actual (se pueden abrir libremente)
 * - 'today': Día actual (se puede abrir, destacado visualmente)
 * - 'future': Días posteriores (bloqueados, no se pueden abrir)
 *
 * @param dayNumber - Número del día (1-24/25)
 * @param currentDay - Día actual del mes
 * @param config - Configuración del calendario
 * @returns Estado del día
 */
export function getDayStatus(
  dayNumber: number,
  currentDay: number,
  config: CalendarConfig = DEFAULT_CONFIG
): DayStatus {
  // Si hay un día forzado para testing, usarlo
  const effectiveDay = config.forceDay ?? currentDay;

  if (dayNumber < effectiveDay) {
    return 'past';
  } else if (dayNumber === effectiveDay) {
    return 'today';
  } else {
    return 'future';
  }
}

/**
 * Obtiene la fecha actual teniendo en cuenta la configuración.
 *
 * @param config - Configuración del calendario
 * @returns Objeto con día, mes y año actuales
 */
export function getCurrentDate(config: CalendarConfig = DEFAULT_CONFIG): {
  day: number;
  month: number;
  year: number;
  isActiveMonth: boolean;
} {
  const now = new Date();
  const day = config.forceDay ?? now.getDate();
  const month = now.getMonth();
  const year = config.activeYear ?? now.getFullYear();

  return {
    day,
    month,
    year,
    isActiveMonth: month === config.activeMonth,
  };
}

/**
 * Genera todos los días del calendario con su contenido y estado.
 * Esta es la función principal que combina toda la lógica.
 *
 * @param config - Configuración del calendario
 * @returns Array de días del calendario listos para mostrar
 */
export function generateCalendarDays(config: CalendarConfig = DEFAULT_CONFIG): CalendarDay[] {
  const { day: currentDay, year } = getCurrentDate(config);
  const contents = assignContentToDays(config.totalDays, year);

  const days: CalendarDay[] = [];

  for (let i = 1; i <= config.totalDays; i++) {
    days.push({
      day: i,
      status: getDayStatus(i, currentDay, config),
      content: contents[i - 1],
      isOpened: false, // El estado de "abierto" se manejará en el componente
    });
  }

  return days;
}

/**
 * Verifica si un día puede ser abierto.
 *
 * @param status - Estado del día
 * @returns true si el día puede abrirse
 */
export function canOpenDay(status: DayStatus): boolean {
  return status === 'past' || status === 'today';
}

/**
 * Formatea el tipo de contenido para mostrar en la UI.
 *
 * @param type - Tipo de contenido
 * @returns Objeto con icono y etiqueta traducidos
 */
export function getContentTypeDisplay(type: SurpriseContent['type']): { icon: string; label: string } {
  const displays = {
    song: { icon: '🎵', label: 'Canción Navideña' },
    message: { icon: '💌', label: 'Mensaje Especial' },
    coupon: { icon: '🎁', label: 'Cupón para Canjear' },
  };

  return displays[type];
}
