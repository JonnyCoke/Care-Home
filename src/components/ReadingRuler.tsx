import { useEffect, useState } from 'react';

interface ReadingRulerProps {
  active: boolean;
}

/**
 * Calm horizontal reading focus mask following pointer or touch position.
 * Helps older adults, low-vision readers, and people with dyslexia track
 * one comfortable band of text at a time without glare or distraction.
 */
export function ReadingRuler({ active }: ReadingRulerProps) {
  const [yPos, setYPos] = useState<number>(() =>
    typeof window !== 'undefined' ? Math.round(window.innerHeight * 0.42) : 320
  );

  useEffect(() => {
    if (!active) return;

    const handleMove = (e: PointerEvent) => {
      setYPos(e.clientY);
    };
    const handleTouch = (e: TouchEvent) => {
      if (e.touches[0]) {
        setYPos(e.touches[0].clientY);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        setYPos((prev) => Math.min(window.innerHeight - 60, prev + 28));
      } else if (e.key === 'ArrowUp') {
        setYPos((prev) => Math.max(60, prev - 28));
      }
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('touchmove', handleTouch, { passive: true });
    window.addEventListener('keydown', handleKey);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('touchmove', handleTouch);
      window.removeEventListener('keydown', handleKey);
    };
  }, [active]);

  if (!active) return null;

  const bandHeight = 104;
  const topShadeHeight = Math.max(0, yPos - bandHeight / 2);
  const bottomShadeTop = yPos + bandHeight / 2;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none select-none"
    >
      {/* Top soft dimming mask */}
      <div
        className="fixed inset-x-0 top-0"
        style={{
          height: `${topShadeHeight}px`,
          backgroundColor: 'rgba(14, 11, 8, 0.34)',
          borderBottom: '2px solid var(--accent-fill)',
        }}
      />
      {/* Bottom soft dimming mask */}
      <div
        className="fixed inset-x-0 bottom-0"
        style={{
          top: `${bottomShadeTop}px`,
          backgroundColor: 'rgba(14, 11, 8, 0.34)',
          borderTop: '2px solid var(--accent-fill)',
        }}
      />
    </div>
  );
}
