/**
 * ============================================
 * COMPONENTE Snowfall - EFECTO DE NIEVE
 * ============================================
 * Genera copos de nieve animados como fondo decorativo.
 */

import { useMemo } from 'react';

interface SnowflakeProps {
  index: number;
}

function Snowflake({ index }: SnowflakeProps) {
  // Generar propiedades aleatorias pero consistentes para cada copo
  const style = useMemo(() => {
    const leftPosition = (index * 17) % 100; // Distribución pseudo-aleatoria
    const animationDuration = 10 + (index % 10) * 2; // 10-30 segundos
    const animationDelay = (index * 0.5) % 10; // 0-10 segundos de delay
    const size = 0.5 + (index % 5) * 0.3; // 0.5-2rem

    return {
      left: `${leftPosition}%`,
      animationDuration: `${animationDuration}s`,
      animationDelay: `${animationDelay}s`,
      fontSize: `${size}rem`,
    };
  }, [index]);

  // Alternar entre diferentes símbolos de nieve
  const snowSymbols = ['❄', '❅', '❆', '✻', '✼'];
  const symbol = snowSymbols[index % snowSymbols.length];

  return (
    <div
      className="snowflake"
      style={style}
    >
      {symbol}
    </div>
  );
}

interface SnowfallProps {
  /** Número de copos de nieve a mostrar */
  count?: number;
}

export function Snowfall({ count = 30 }: SnowfallProps) {
  const snowflakes = useMemo(() =>
    Array.from({ length: count }, (_, i) => i),
    [count]
  );

  return (
    <div className="snow-container" aria-hidden="true">
      {snowflakes.map((index) => (
        <Snowflake key={index} index={index} />
      ))}
    </div>
  );
}
