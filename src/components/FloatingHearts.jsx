import React, { useMemo } from 'react';

export default function FloatingHearts({ count = 25 }) {
  const hearts = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => {
      const size = Math.random() * 20 + 12; // 12px to 32px
      const left = Math.random() * 100; // 0% to 100%
      const delay = Math.random() * 8; // 0s to 8s
      const duration = Math.random() * 8 + 6; // 6s to 14s
      const opacity = Math.random() * 0.45 + 0.15; // 0.15 to 0.6 opacity
      const colors = ['#E63946', '#FFB3C6', '#FFD6E0'];
      const color = colors[Math.floor(Math.random() * colors.length)];
      return {
        id: i,
        size,
        left,
        delay,
        duration,
        opacity,
        color,
      };
    });
  }, [count]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {hearts.map((heart) => (
        <svg
          key={heart.id}
          className="absolute bottom-0 animate-heart-float"
          style={{
            left: `${heart.left}%`,
            width: `${heart.size}px`,
            height: `${heart.size}px`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
            opacity: heart.opacity,
            fill: heart.color,
          }}
          viewBox="0 0 24 24"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ))}
    </div>
  );
}
