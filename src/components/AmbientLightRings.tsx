interface AmbientLightRingsProps {
  visible: boolean;
}

/**
 * Whisper-subtle ambient visual motif referencing the graceful passage of time:
 *  - Concentric fine-line tree growth rings (longevity, strength, and wisdom
 *    deepening with every passing year).
 *  - A slow, breathing golden-hour daylight wash moving softly across the edge
 *    of the canvas like late-afternoon sunlight on a quiet linen wall.
 *
 * Non-interactive, zero floating shapes over text, automatically hidden in
 * High Contrast Light mode or when motion is paused.
 */
export function AmbientLightRings({ visible }: AmbientLightRingsProps) {
  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="ambient-motif-layer fixed inset-0 z-30 overflow-hidden pointer-events-none select-none"
    >
      {/* 1. Slow breathing golden-hour daylight wash (circadian calm) */}
      <div className="ambient-sunbeam absolute -top-[22%] -right-[14%] w-[68vw] h-[68vw] max-w-[980px] max-h-[980px] rounded-full" />

      {/* 2. Subtle counter-glow grounding the opposite corner */}
      <div className="ambient-sunbeam-secondary absolute -bottom-[26%] -left-[18%] w-[56vw] h-[56vw] max-w-[820px] max-h-[820px] rounded-full" />

      {/* 3. Concentric fine-line growth rings anchored quietly in the upper-right margin */}
      <svg
        viewBox="0 0 640 640"
        fill="none"
        className="ambient-rings-svg absolute -top-40 -right-40 w-[520px] h-[520px] sm:w-[640px] sm:h-[640px]"
      >
        <g stroke="var(--accent-fill)" strokeOpacity="0.22">
          <ellipse cx="320" cy="320" rx="68" ry="64" strokeWidth="0.7" transform="rotate(-8 320 320)" />
          <ellipse cx="320" cy="320" rx="112" ry="104" strokeWidth="0.65" transform="rotate(6 320 320)" />
          <ellipse cx="320" cy="320" rx="158" ry="149" strokeWidth="0.6" transform="rotate(-14 320 320)" />
          <ellipse cx="320" cy="320" rx="206" ry="194" strokeWidth="0.55" transform="rotate(10 320 320)" />
          <ellipse cx="320" cy="320" rx="256" ry="242" strokeWidth="0.5" transform="rotate(-5 320 320)" />
          <ellipse cx="320" cy="320" rx="304" ry="290" strokeWidth="0.45" transform="rotate(4 320 320)" />
        </g>
        {/* Whisper-thin architectural brass sundial tick */}
        <line
          x1="320"
          y1="26"
          x2="320"
          y2="78"
          stroke="var(--accent-fill)"
          strokeOpacity="0.28"
          strokeWidth="0.75"
        />
      </svg>

      {/* 4. Secondary delicate arc balancing the lower-left viewport corner */}
      <svg
        viewBox="0 0 480 480"
        fill="none"
        className="ambient-rings-svg-slow absolute -bottom-36 -left-36 w-[380px] h-[380px] sm:w-[460px] sm:h-[460px]"
      >
        <g stroke="var(--accent-fill)" strokeOpacity="0.16">
          <ellipse cx="240" cy="240" rx="88" ry="82" strokeWidth="0.65" transform="rotate(12 240 240)" />
          <ellipse cx="240" cy="240" rx="142" ry="134" strokeWidth="0.55" transform="rotate(-7 240 240)" />
          <ellipse cx="240" cy="240" rx="198" ry="188" strokeWidth="0.5" transform="rotate(5 240 240)" />
        </g>
      </svg>
    </div>
  );
}
