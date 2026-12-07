export function GoldenRings({ className = 'w-40 h-24' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="goldBandLeft" x1="25" y1="18" x2="120" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9A7214" />
          <stop offset="22%" stopColor="#F5DC86" />
          <stop offset="45%" stopColor="#C89B2B" />
          <stop offset="68%" stopColor="#FFF0B8" />
          <stop offset="88%" stopColor="#9C7112" />
          <stop offset="100%" stopColor="#6E4E0A" />
        </linearGradient>

        <linearGradient id="goldBandRight" x1="95" y1="22" x2="195" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C590C" />
          <stop offset="20%" stopColor="#E6C35A" />
          <stop offset="46%" stopColor="#FFF2BF" />
          <stop offset="72%" stopColor="#BA8B1E" />
          <stop offset="92%" stopColor="#E9CA6C" />
          <stop offset="100%" stopColor="#7A570A" />
        </linearGradient>

        <linearGradient id="goldInnerRim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7A560B" />
          <stop offset="50%" stopColor="#DFB94C" />
          <stop offset="100%" stopColor="#654607" />
        </linearGradient>

        <filter id="ringShadow" x="-15%" y="-15%" width="130%" height="145%">
          <feDropShadow dx="0" dy="8" stdDeviation="5" floodColor="#6E521C" floodOpacity="0.24" />
        </filter>
      </defs>

      <g filter="url(#ringShadow)">
        {/* Aliança esquerda (base) */}
        <g transform="rotate(-11 78 56)">
          <ellipse
            cx="78"
            cy="56"
            rx="42"
            ry="29"
            stroke="url(#goldInnerRim)"
            strokeWidth="12"
          />
          <ellipse
            cx="78"
            cy="56"
            rx="42"
            ry="29"
            stroke="url(#goldBandLeft)"
            strokeWidth="8.5"
          />
          <ellipse
            cx="78"
            cy="54.5"
            rx="40"
            ry="27"
            stroke="#FFF7D6"
            strokeOpacity="0.55"
            strokeWidth="1.4"
          />
        </g>

        {/* Aliança direita (entrelaçada) */}
        <g transform="rotate(14 134 65)">
          <ellipse
            cx="134"
            cy="65"
            rx="43"
            ry="30"
            stroke="url(#goldInnerRim)"
            strokeWidth="12.5"
          />
          <ellipse
            cx="134"
            cy="65"
            rx="43"
            ry="30"
            stroke="url(#goldBandRight)"
            strokeWidth="8.8"
          />
          <ellipse
            cx="134"
            cy="63.5"
            rx="41"
            ry="28"
            stroke="#FFF8DC"
            strokeOpacity="0.6"
            strokeWidth="1.5"
          />
        </g>

        {/* Arco superior da aliança esquerda passando sobre a direita para efeito de entrelaçamento */}
        <g transform="rotate(-11 78 56)">
          <path
            d="M 78 27 A 42 29 0 0 1 119 50"
            stroke="url(#goldInnerRim)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 78 27 A 42 29 0 0 1 119 50"
            stroke="url(#goldBandLeft)"
            strokeWidth="8.5"
            strokeLinecap="round"
          />
          <path
            d="M 81 27.5 A 40 27 0 0 1 117 48.5"
            stroke="#FFF8DC"
            strokeOpacity="0.65"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      </g>
    </svg>
  );
}
