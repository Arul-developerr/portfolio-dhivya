export function StaticCrystalFallback() {
  return (
    <div className="w-full h-[270px] sm:h-[340px] lg:h-[390px] flex items-center justify-center p-4">
      <svg viewBox="0 0 320 320" className="w-full max-w-[270px] h-auto" aria-hidden="true">
        <defs>
          <radialGradient id="crystalFallbackGrad" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFF8F3" />
            <stop offset="50%" stopColor="#FFC9B5" />
            <stop offset="100%" stopColor="#B8A1E8" />
          </radialGradient>
        </defs>
        <circle
          cx="160"
          cy="160"
          r="124"
          stroke="#D4A95A"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeDasharray="6 6"
          fill="none"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="140"
          ry="48"
          transform="rotate(-24 160 160)"
          stroke="#C2417F"
          strokeOpacity="0.65"
          strokeWidth="1.5"
          fill="none"
        />
        <polygon
          points="160,62 238,120 212,218 108,218 82,120"
          fill="url(#crystalFallbackGrad)"
          stroke="#C2417F"
          strokeWidth="1.5"
        />
        <line x1="160" y1="62" x2="160" y2="218" stroke="#D4A95A" strokeOpacity="0.7" />
        <line x1="82" y1="120" x2="238" y2="120" stroke="#D4A95A" strokeOpacity="0.6" />
      </svg>
    </div>
  );
}
