export default function CircuitBackground() {
  return (
    <svg
      className="circuit-bg"
      viewBox="0 0 1200 900"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="circuitFade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00D9FF" />
          <stop offset="100%" stopColor="#7C5CFC" />
        </linearGradient>
      </defs>
      <g stroke="url(#circuitFade)" strokeWidth="1" fill="none" opacity="0.18">
        <path d="M0 120 H260 V260 H520 V80 H900 V320 H1200" />
        <path d="M0 640 H180 V500 H460 V700 H820 V560 H1200" />
        <path d="M140 0 V180 H400 V420" />
        <path d="M1040 0 V200 H760 V460 H1040 V900" />
      </g>
      <g fill="#00D9FF" opacity="0.5">
        <circle cx="260" cy="120" r="3" className="circuit-pulse" style={{ animationDelay: "0s" }} />
        <circle cx="520" cy="260" r="3" className="circuit-pulse" style={{ animationDelay: "0.6s" }} />
        <circle cx="900" cy="80" r="3" className="circuit-pulse" style={{ animationDelay: "1.2s" }} />
        <circle cx="460" cy="700" r="3" className="circuit-pulse" style={{ animationDelay: "1.8s" }} />
        <circle cx="1040" cy="200" r="3" className="circuit-pulse" style={{ animationDelay: "0.3s" }} />
      </g>
    </svg>
  );
}
