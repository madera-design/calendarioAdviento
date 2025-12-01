/**
 * ============================================
 * CALENDARIO DE ADVIENTO - APLICACIÓN PRINCIPAL
 * ============================================
 *
 * Una SPA festiva y cálida para descubrir sorpresas
 * cada día del adviento (1-24 de diciembre).
 *
 * Características:
 * - Solo se puede abrir la casilla del día actual o días pasados
 * - Los días futuros están bloqueados
 * - Contenido aleatorio: canciones, mensajes de amor y cupones
 * - Diseño responsive y animaciones navideñas
 * - Estado persistido en localStorage
 */

import { AdventCalendar, Snowfall } from './components';
import { getCurrentDate, DEFAULT_CONFIG } from './utils/calendar';

function App() {
  const { day, isActiveMonth } = getCurrentDate(DEFAULT_CONFIG);

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Efecto de nieve en el fondo */}
      <Snowfall count={40} />

      {/* Contenido principal */}
      <main className="relative z-10 flex-1 flex flex-col items-center px-4 py-8 md:py-12">
        {/* Header con título */}
        <header className="text-center mb-8 md:mb-12">
          {/* Decoración superior */}
          <div className="flex justify-center gap-2 mb-4 text-3xl md:text-4xl">
            <span className="animate-[float_3s_ease-in-out_infinite]">🎄</span>
            <span className="animate-[float_3s_ease-in-out_infinite_0.5s]">⭐</span>
            <span className="animate-[float_3s_ease-in-out_infinite_1s]">🎄</span>
          </div>

          {/* Título principal */}
          <h1 className="christmas-title text-4xl md:text-6xl lg:text-7xl text-amber-400 mb-4">
            Calendario de Adviento
          </h1>

          {/* Subtítulo */}
          <p className="text-center text-lg md:text-xl text-green-100/80 max-w-md mx-auto">
            Abre cada día una nueva sorpresa llena de amor y alegría navideña
          </p>

          {/* Indicador del día actual */}
          {isActiveMonth && (
            <div className="mt-6 inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <span className="text-amber-400">🎅</span>
              <span className="text-white">
                Hoy es <strong className="text-amber-300">1 de diciembre, día {day}</strong>
              </span>
            </div>
          )}

          {/* Aviso si estamos fuera de diciembre */}
          {!isActiveMonth && (
            <div className="mt-6 inline-flex items-center gap-2 bg-amber-500/20 backdrop-blur-sm px-4 py-2 rounded-full border border-amber-500/30">
              <span>⚠️</span>
              <span className="text-amber-200 text-sm">
                El calendario está activo en diciembre. Actualmente mostrando día {day}.
              </span>
            </div>
          )}
        </header>

        {/* Calendario */}
        <AdventCalendar />

        {/* Footer */}
        <footer className="mt-auto pt-8 text-center text-white/50 text-sm">
          <p>Hecho con ❤️ para ti</p>
          <p className="mt-1">¡Feliz Navidad! 🎄</p>
        </footer>
      </main>

      {/* Decoraciones de esquinas */}
      <div className="fixed top-4 left-4 text-4xl opacity-50 hidden lg:block">🦌</div>
      <div className="fixed top-4 right-4 text-4xl opacity-50 hidden lg:block">🎅</div>
      <div className="fixed bottom-4 left-4 text-4xl opacity-50 hidden lg:block">🎁</div>
      <div className="fixed bottom-4 right-4 text-4xl opacity-50 hidden lg:block">☃️</div>
    </div>
  );
}

export default App;
