export function BotanicalDecor() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
      aria-hidden="true"
    >
      {/* Brilho aquarelado amarelo suave no canto superior direito */}
      <div
        className="absolute -right-12 -top-12 h-64 w-64 rounded-full opacity-55 blur-2xl"
        style={{
          background:
            'radial-gradient(circle, rgba(251, 224, 128, 0.72) 0%, rgba(247, 211, 102, 0.28) 52%, transparent 75%)',
        }}
      />

      {/* Brilho aquarelado amarelo suave no canto inferior esquerdo */}
      <div
        className="absolute -bottom-16 -left-14 h-72 w-72 rounded-full opacity-50 blur-2xl"
        style={{
          background:
            'radial-gradient(circle, rgba(251, 224, 128, 0.68) 0%, rgba(244, 206, 98, 0.24) 55%, transparent 78%)',
        }}
      />

      {/* Barra dourada vertical superior esquerda (inspirada no convite) */}
      <div className="gold-foil-bar absolute left-5 top-8 h-28 w-[5px] rounded-full opacity-85 sm:left-8 sm:top-10 sm:h-36" />

      {/* Barra dourada vertical inferior direita (inspirada no convite) */}
      <div className="gold-foil-bar absolute bottom-8 right-5 h-28 w-[5px] rounded-full opacity-85 sm:bottom-10 sm:right-8 sm:h-36" />

      {/* Ramo floral dourado superior direito */}
      <svg
        viewBox="0 0 180 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -right-2 -top-2 h-40 w-40 opacity-85 sm:h-48 sm:w-48"
      >
        {/* Pétalas aquareladas ao fundo */}
        <circle cx="132" cy="48" r="24" fill="#FCE694" fillOpacity="0.45" />
        <circle cx="102" cy="36" r="18" fill="#FBE082" fillOpacity="0.38" />
        <circle cx="148" cy="84" r="20" fill="#FDE9A2" fillOpacity="0.4" />
        <circle cx="116" cy="74" r="15" fill="#F8D872" fillOpacity="0.32" />

        {/* Galhos delicados */}
        <path
          d="M174 128 C142 108, 122 86, 102 44"
          stroke="#B3923C"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M148 110 C128 106, 108 98, 90 82"
          stroke="#B3923C"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M160 118 C154 94, 152 72, 156 50"
          stroke="#B3923C"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Folhas */}
        <path
          d="M138 108 C122 108, 112 116, 104 124 C118 124, 130 118, 138 108Z"
          fill="#BFA04A"
          fillOpacity="0.85"
        />
        <path
          d="M118 98 C108 86, 98 78, 86 76 C92 88, 102 96, 118 98Z"
          fill="#C6A652"
          fillOpacity="0.8"
        />
        <path
          d="M150 84 C162 76, 170 66, 174 56 C162 60, 154 70, 150 84Z"
          fill="#BFA04A"
          fillOpacity="0.82"
        />

        {/* Flor 1 */}
        <g transform="translate(102 42)">
          <circle cx="0" cy="-7" r="4.5" fill="#E3C15A" />
          <circle cx="6.5" cy="-2" r="4.5" fill="#E3C15A" />
          <circle cx="4" cy="5.5" r="4.5" fill="#E3C15A" />
          <circle cx="-4" cy="5.5" r="4.5" fill="#E3C15A" />
          <circle cx="-6.5" cy="-2" r="4.5" fill="#E3C15A" />
          <circle cx="0" cy="0" r="2.6" fill="#9E791E" />
        </g>

        {/* Flor 2 */}
        <g transform="translate(155 48) scale(0.82)">
          <circle cx="0" cy="-7" r="4.5" fill="#DFBB50" />
          <circle cx="6.5" cy="-2" r="4.5" fill="#DFBB50" />
          <circle cx="4" cy="5.5" r="4.5" fill="#DFBB50" />
          <circle cx="-4" cy="5.5" r="4.5" fill="#DFBB50" />
          <circle cx="-6.5" cy="-2" r="4.5" fill="#DFBB50" />
          <circle cx="0" cy="0" r="2.6" fill="#9E791E" />
        </g>
      </svg>

      {/* Ramo floral dourado inferior esquerdo */}
      <svg
        viewBox="0 0 180 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -bottom-2 -left-2 h-40 w-40 opacity-85 sm:h-48 sm:w-48"
      >
        <circle cx="44" cy="134" r="24" fill="#FCE694" fillOpacity="0.45" />
        <circle cx="74" cy="146" r="18" fill="#FBE082" fillOpacity="0.38" />
        <circle cx="32" cy="96" r="19" fill="#FDE9A2" fillOpacity="0.4" />

        <path
          d="M8 172 C24 142, 42 114, 52 72"
          stroke="#B3923C"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M20 156 C44 142, 66 126, 86 106"
          stroke="#B3923C"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M16 146 C18 124, 14 102, 8 84"
          stroke="#B3923C"
          strokeWidth="1.35"
          strokeLinecap="round"
        />

        <path
          d="M34 144 C52 146, 68 140, 82 128 C66 128, 48 134, 34 144Z"
          fill="#BFA04A"
          fillOpacity="0.85"
        />
        <path
          d="M44 114 C58 106, 68 94, 76 80 C62 86, 50 98, 44 114Z"
          fill="#C6A652"
          fillOpacity="0.8"
        />

        <g transform="translate(52 70)">
          <circle cx="0" cy="-7" r="4.5" fill="#E3C15A" />
          <circle cx="6.5" cy="-2" r="4.5" fill="#E3C15A" />
          <circle cx="4" cy="5.5" r="4.5" fill="#E3C15A" />
          <circle cx="-4" cy="5.5" r="4.5" fill="#E3C15A" />
          <circle cx="-6.5" cy="-2" r="4.5" fill="#E3C15A" />
          <circle cx="0" cy="0" r="2.6" fill="#9E791E" />
        </g>

        <g transform="translate(10 82) scale(0.8)">
          <circle cx="0" cy="-7" r="4.5" fill="#DFBB50" />
          <circle cx="6.5" cy="-2" r="4.5" fill="#DFBB50" />
          <circle cx="4" cy="5.5" r="4.5" fill="#DFBB50" />
          <circle cx="-4" cy="5.5" r="4.5" fill="#DFBB50" />
          <circle cx="-6.5" cy="-2" r="4.5" fill="#DFBB50" />
          <circle cx="0" cy="0" r="2.6" fill="#9E791E" />
        </g>
      </svg>
    </div>
  );
}
