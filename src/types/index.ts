/**
 * ============================================
 * TIPOS TYPESCRIPT - CALENDARIO DE ADVIENTO
 * ============================================
 * Define las interfaces y tipos para todo el proyecto
 */

/** Tipos de contenido que puede tener cada día */
export type ContentType = 'song' | 'message' | 'coupon';

/** Estados posibles de un día del calendario */
export type DayStatus = 'past' | 'today' | 'future';

/** Contenido de tipo canción navideña */
export interface SongContent {
  type: 'song';
  title: string;
  artist: string;
  url: string;
  emoji: string;
}

/** Contenido de tipo mensaje de amor/afecto */
export interface MessageContent {
  type: 'message';
  text: string;
  author?: string;
  emoji: string;
}

/** Contenido de tipo cupón canjeable */
export interface CouponContent {
  type: 'coupon';
  title: string;
  description: string;
  emoji: string;
}

/** Unión de todos los tipos de contenido posibles */
export type SurpriseContent = SongContent | MessageContent | CouponContent;

/** Representa un día del calendario de adviento */
export interface CalendarDay {
  day: number;
  status: DayStatus;
  content: SurpriseContent;
  isOpened: boolean;
}

/** Configuración del calendario */
export interface CalendarConfig {
  /** Número total de días (24 o 25) */
  totalDays: number;
  /** Mes para el cual está activo el calendario (0-11, donde 11 es diciembre) */
  activeMonth: number;
  /** Año activo (opcional, para testing) */
  activeYear?: number;
  /** Forzar un día específico para testing (1-25) */
  forceDay?: number;
}
