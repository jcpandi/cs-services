/**
 * Stylised cross-section of a home septic system: house -> tank -> distribution box -> drain field.
 * Pure SVG so it stays crisp at any size. Parts carry class names that GSAP animates:
 *   .s-draw   strokes drawn on during intro
 *   .s-flow   dashed "effluent" lines that run continuously
 *   .s-drip   percolation drops below the drain field
 *   .s-scan   x-ray scan beam
 *   .s-label  HUD labels
 *   .s-part-* groups that can be highlighted
 */
export default function SepticScene({
  id,
  className = "",
  preserve = "xMidYMax slice",
  labels = true,
  sky = true,
}: {
  id: string;
  className?: string;
  preserve?: string;
  labels?: boolean;
  sky?: boolean;
}) {
  const g = (n: string) => `${id}-${n}`;
  const url = (n: string) => `url(#${g(n)})`;

  const stars = Array.from({ length: 46 }, (_, i) => {
    // deterministic pseudo-random so server and client render the same thing
    const x = (i * 337.7) % 1600;
    const y = (i * 97.3) % 330;
    const r = ((i * 13) % 10) / 10 + 0.4;
    return { x, y, r, o: 0.15 + ((i * 7) % 10) / 22 };
  });

  const gravel = Array.from({ length: 90 }, (_, i) => {
    const lane = i % 3;
    const y = [620, 700, 780][lane] + (((i * 31) % 26) - 13);
    const x = 1322 + ((i * 53) % 262);
    return { x, y, r: 1.4 + ((i * 17) % 10) / 6 };
  });

  const drips = Array.from({ length: 18 }, (_, i) => ({
    x: 1335 + ((i * 47) % 245),
    y: [632, 712, 792][i % 3],
  }));

  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio={preserve}
      className={className}
      role="img"
      aria-label="Illustration of a home septic system: house, septic tank, distribution box and drain field"
    >
      <defs>
        <linearGradient id={g("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#070a0e" />
          <stop offset="1" stopColor="#141d27" />
        </linearGradient>
        <radialGradient id={g("dusk")} cx="0.78" cy="0.53" r="0.45">
          <stop offset="0" stopColor="#ff6a13" stopOpacity="0.38" />
          <stop offset="0.45" stopColor="#ff6a13" stopOpacity="0.08" />
          <stop offset="1" stopColor="#ff6a13" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={g("soil")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d1813" />
          <stop offset="1" stopColor="#0b0907" />
        </linearGradient>
        <linearGradient id={g("tank")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a333d" />
          <stop offset="1" stopColor="#151b22" />
        </linearGradient>
        <linearGradient id={g("liquid")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffb25b" stopOpacity="0.28" />
          <stop offset="1" stopColor="#ff6a13" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id={g("scan")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffb25b" stopOpacity="0" />
          <stop offset="0.85" stopColor="#ffb25b" stopOpacity="0.18" />
          <stop offset="1" stopColor="#ffd9a8" stopOpacity="0.9" />
        </linearGradient>
        <filter id={g("glow")} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <clipPath id={g("under")}>
          <rect x="0" y="470" width="1600" height="430" />
        </clipPath>
      </defs>

      <g className="s-cam">
        {/* Sky */}
        {sky && <rect width="1600" height="900" fill={url("sky")} />}
        {sky && <rect width="1600" height="900" fill={url("dusk")} />}
        <g className="s-stars">
          {stars.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o} />
          ))}
        </g>

        {/* Tree line */}
        <path
          className="s-trees"
          fill="#0c1218"
          d="M0 470V430l30-18 22 10 28-34 26 26 30-12 24 20 34-40 30 36 26-14 30 22 40-30 30 24 34-8 28 20 36-44 30 40 28-10 30 16 40-26 30 22 26-6 34 18 30-28 28 24 40-14 26 12 34-36 30 34 30-8 28 14 34-30 32 28 30-10 30 14 36-46 28 40 30-6 32 16 30-24 34 22 30-12 28 18 36-36 30 34 28-8 30 12 34-28 30 30 30-14 30 20V470Z"
        />
        <path
          fill="#090d12"
          d="M0 470v-22l40-10 40 14 50-18 60 16 50-12 70 14 60-10 70 18 60-14 70 12 60-10 80 16 70-14 60 12 80-10 60 14 70-12 60 16 70-12 60 10 70-14 70 16v14Z"
        />

        {/* House */}
        <g className="s-part-house">
          <path d="M640 368 770 282l130 86" fill="#121a22" stroke="#8b929b" strokeWidth="2" className="s-draw" />
          <rect x="660" y="362" width="220" height="108" fill="#121a22" stroke="#8b929b" strokeWidth="2" className="s-draw" />
          <rect x="840" y="300" width="20" height="40" fill="#121a22" stroke="#8b929b" strokeWidth="2" className="s-draw" />
          <rect x="690" y="390" width="42" height="36" rx="2" fill="#ffb25b" className="s-window" opacity="0.9" filter={url("glow")} />
          <path d="M711 390v36M690 408h42" stroke="#121a22" strokeWidth="3" />
          <rect x="800" y="405" width="36" height="65" rx="2" fill="#0a0f14" stroke="#8b929b" strokeWidth="2" />
        </g>

        {/* Ground */}
        <rect x="0" y="470" width="1600" height="430" fill={url("soil")} />
        <g clipPath={url("under")} stroke="#3a3027" strokeOpacity="0.5" fill="none">
          <path d="M0 560c200-18 380 22 600 0s420-26 620 0 300 10 380 0" />
          <path d="M0 690c220 20 400-14 620 6s420 18 640-6 260-8 340 0" strokeDasharray="2 8" />
          <path d="M0 820c260-16 460 14 700 0s500-18 900 4" />
        </g>
        <path d="M0 470h1600" stroke="#5f6b45" strokeWidth="3" />
        <path d="M0 470h1600" stroke="#9fb36b" strokeWidth="1" strokeOpacity="0.4" />

        {/* Inlet pipe */}
        <g className="s-part-inlet">
          <path d="M850 470v30q0 10 10 13l100 22" stroke="#4a545f" strokeWidth="14" fill="none" strokeLinecap="round" className="s-draw" />
          <path d="M850 470v30q0 10 10 13l100 22" stroke="#ffb25b" strokeWidth="3" fill="none" strokeDasharray="10 14" className="s-flow" filter={url("glow")} />
        </g>

        {/* Tank */}
        <g className="s-part-tank">
          <rect x="990" y="466" width="40" height="52" fill="#2a333d" stroke="#8b929b" strokeWidth="2" className="s-draw" />
          <rect x="1140" y="466" width="40" height="52" fill="#2a333d" stroke="#8b929b" strokeWidth="2" className="s-draw" />
          <rect x="980" y="461" width="60" height="9" rx="2" fill="#4d5762" className="s-lid" />
          <rect x="1130" y="461" width="60" height="9" rx="2" fill="#4d5762" className="s-lid" />
          <rect x="960" y="515" width="240" height="175" rx="26" fill={url("tank")} stroke="#8b929b" strokeWidth="2.5" className="s-draw" />
          <rect x="964" y="560" width="232" height="126" rx="22" fill={url("liquid")} className="s-liquid" />
          <path d="M970 560h220" stroke="#ffb25b" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="6 6" className="s-flow-slow" />
          <path d="M1110 545v145" stroke="#8b929b" strokeWidth="2" strokeOpacity="0.7" />
          <path d="M972 662c30-8 60 6 90-2s30 6 46 4" stroke="#6b5a45" strokeWidth="10" strokeLinecap="round" fill="none" opacity="0.8" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={i} cx={990 + i * 20} cy={640} r={2 + (i % 3)} fill="#ffb25b" opacity="0.6" className="s-bubble" />
          ))}
        </g>

        {/* Outlet + distribution box */}
        <g className="s-part-dbox">
          <path d="M1200 556h50" stroke="#4a545f" strokeWidth="12" strokeLinecap="round" className="s-draw" />
          <path d="M1200 556h50" stroke="#ffb25b" strokeWidth="3" strokeDasharray="10 14" className="s-flow" filter={url("glow")} />
          <rect x="1250" y="538" width="44" height="40" rx="5" fill="#2a333d" stroke="#8b929b" strokeWidth="2" className="s-draw" />
          <path d="M1294 558h16v222" stroke="#4a545f" strokeWidth="10" fill="none" strokeLinecap="round" className="s-draw" />
          <path d="M1294 558h16v222" stroke="#ffb25b" strokeWidth="2.5" fill="none" strokeDasharray="8 14" className="s-flow" filter={url("glow")} />
        </g>

        {/* Drain field */}
        <g className="s-part-field">
          {[620, 700, 780].map((y) => (
            <rect key={y} x="1316" y={y - 18} width="274" height="36" rx="6" fill="#2b241c" opacity="0.8" />
          ))}
          {gravel.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={p.r} fill="#6e6252" opacity="0.7" />
          ))}
          {[620, 700, 780].map((y) => (
            <g key={y}>
              <path d={`M1310 ${y}H1588`} stroke="#4a545f" strokeWidth="8" strokeLinecap="round" className="s-draw" />
              <path d={`M1310 ${y}H1588`} stroke="#ffb25b" strokeWidth="2.5" strokeDasharray="8 14" className="s-flow" filter={url("glow")} />
            </g>
          ))}
          {drips.map((d, i) => (
            <circle key={i} cx={d.x} cy={d.y} r="2.2" fill="#ffb25b" className="s-drip" opacity="0" />
          ))}
        </g>

        {/* Scan beam */}
        <g clipPath={url("under")}>
          <rect className="s-scan" x="-160" y="470" width="160" height="430" fill={url("scan")} opacity="0" />
        </g>

        {/* HUD labels */}
        {labels && (
          <g fontFamily="var(--font-barlow-condensed), sans-serif" fontWeight="700" letterSpacing="2" fontSize="15" fill="#d7dbe0">
            <g className="s-label">
              <path d="M905 524 880 590h-60" stroke="#ff6a13" strokeWidth="1.5" fill="none" />
              <circle cx="905" cy="524" r="4" fill="#ff6a13" />
              <text x="700" y="595">01 · INLET</text>
            </g>
            <g className="s-label">
              <path d="M1080 700v50h-40" stroke="#ff6a13" strokeWidth="1.5" fill="none" />
              <circle cx="1080" cy="700" r="4" fill="#ff6a13" />
              <text x="900" y="755">02 · SEPTIC TANK</text>
            </g>
            <g className="s-label">
              <path d="M1272 538v-40h40" stroke="#ff6a13" strokeWidth="1.5" fill="none" />
              <circle cx="1272" cy="538" r="4" fill="#ff6a13" />
              <text x="1318" y="503">03 · D-BOX</text>
            </g>
            <g className="s-label">
              <path d="M1450 800v40h-60" stroke="#ff6a13" strokeWidth="1.5" fill="none" />
              <circle cx="1450" cy="800" r="4" fill="#ff6a13" />
              <text x="1232" y="845">04 · DRAIN FIELD</text>
            </g>
          </g>
        )}
      </g>
    </svg>
  );
}
