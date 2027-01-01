// Dibujos propios para instrumentos que no tienen un emoji correcto.
function Drawing({ children }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width="1em"
      height="1em"
      aria-hidden="true"
      className="inline-block align-[-0.125em]"
    >
      {children}
    </svg>
  );
}

// Guitarra pequeña, de madera clara y cinco cuerdas.
function Vihuela() {
  return (
    <Drawing>
      <g transform="rotate(40 32 32) translate(7 7) scale(0.78)">
        <rect x="28" y="1" width="8" height="10" rx="2" fill="#5B3216" />
        <g fill="#C9B48C">
          <circle cx="26.6" cy="3.6" r="1.2" />
          <circle cx="26.6" cy="7.6" r="1.2" />
          <circle cx="37.4" cy="2.8" r="1.2" />
          <circle cx="37.4" cy="5.8" r="1.2" />
          <circle cx="37.4" cy="8.8" r="1.2" />
        </g>
        <path
          d="M32 27c-7 0-11 3-11 8 0 4 2 5 2 7.5 0 2.5-5 4-5 10.5C18 59.5 24 63 32 63s14-3.5 14-10c0-6.5-5-8-5-10.5 0-2.5 2-3.5 2-7.5 0-5-4-8-11-8z"
          fill="#EDBE74"
          stroke="#8A4B1F"
          strokeWidth="2"
        />
        <rect x="29" y="10" width="6" height="26" fill="#3E2412" />
        <path d="M29 15h6M29 19.5h6M29 24h6M29 28h6" stroke="#D9C7A3" strokeWidth="0.7" />
        <circle cx="32" cy="41" r="4.8" fill="#3E2412" stroke="#8A4B1F" strokeWidth="1.4" />
        <rect x="26" y="53" width="12" height="2.6" rx="1" fill="#5B3216" />
        <path
          d="M30 10v44M31 10v44M32 10v44M33 10v44M34 10v44"
          stroke="#FFF8E7"
          strokeWidth="0.45"
        />
      </g>
    </Drawing>
  );
}

// Guitarra clásica de seis cuerdas, con mástil largo y roseta.
function GuitarraEspanola() {
  return (
    <Drawing>
      <g transform="rotate(40 32 32) translate(4.5 4.2) scale(0.86)">
        <rect x="27.5" y="-7" width="9" height="11" rx="1.5" fill="#4A2410" />
        <path d="M30 -4.5v6M34 -4.5v6" stroke="#C9B48C" strokeWidth="1.3" strokeLinecap="round" />
        <g fill="#C9B48C">
          <circle cx="26.2" cy="-4.5" r="1.2" />
          <circle cx="26.2" cy="-1.5" r="1.2" />
          <circle cx="26.2" cy="1.5" r="1.2" />
          <circle cx="37.8" cy="-4.5" r="1.2" />
          <circle cx="37.8" cy="-1.5" r="1.2" />
          <circle cx="37.8" cy="1.5" r="1.2" />
        </g>
        <path
          d="M32 28c-7.5 0-12 3.2-12 8.6 0 4.400 2.600 5.400 2.600 8.400 0 3-6.100 5-6.100 12.500C16.500 65.500 23 69.500 32 69.500s15.500-4 15.500-12c0-7.500-6.100-9.500-6.100-12.500 0-3 2.600-4 2.600-8.400C44 31.200 39.500 28 32 28z"
          fill="#D98A3D"
          stroke="#6B2F12"
          strokeWidth="2"
        />
        <rect x="28.5" y="3.5" width="7" height="35" fill="#2F190C" />
        <path
          d="M28.5 8.500h7M28.5 13h7M28.5 17h7M28.5 20.700h7M28.5 24.100h7M28.5 27.200h7M28.5 30h7"
          stroke="#D9C7A3"
          strokeWidth="0.6"
        />
        <circle cx="32" cy="43" r="6.200" fill="#F3E0B8" />
        <circle cx="32" cy="43" r="5.400" fill="#A93226" />
        <circle cx="32" cy="43" r="4.300" fill="#2F190C" />
        <rect x="25" y="57.500" width="14" height="2.800" rx="0.8" fill="#4A2410" />
        <path
          d="M29.500 3.500v55M30.500 3.500v55M31.500 3.500v55M32.500 3.500v55M33.500 3.500v55M34.500 3.500v55"
          stroke="#FFF8E7"
          strokeWidth="0.4"
        />
      </g>
    </Drawing>
  );
}

// Cajón de percusión: caja de madera con boca redonda y tornillos.
function Cajon() {
  return (
    <Drawing>
      <g strokeLinejoin="round">
        <path d="M12 14l8-8h32l-8 8z" fill="#E9BC7C" stroke="#6B3A17" strokeWidth="1.6" />
        <path d="M44 14l8-8v44l-8 9z" fill="#A9642B" stroke="#6B3A17" strokeWidth="1.6" />
        <path d="M12 14h32v45H12z" fill="#D2924A" stroke="#6B3A17" strokeWidth="1.6" />
        <path
          d="M17 16c1.5 13-1.500 27 0 41M23 16c-1 9 1 14 0 19M23 50v7M33 16c1 8-1 12 0 18M33 50v7M39 16c-1.500 14 1.500 27 0 41"
          fill="none"
          stroke="#B87533"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <circle cx="28" cy="31" r="7.500" fill="#2F190C" stroke="#8A4B1F" strokeWidth="1.800" />
        <g fill="#F3E6CF" stroke="#6B3A17" strokeWidth="0.4">
          <circle cx="14.800" cy="17" r="1.200" />
          <circle cx="28" cy="17" r="1.200" />
          <circle cx="41.200" cy="17" r="1.200" />
          <circle cx="14.800" cy="36.500" r="1.200" />
          <circle cx="41.200" cy="36.500" r="1.200" />
          <circle cx="14.800" cy="56" r="1.200" />
          <circle cx="28" cy="56" r="1.200" />
          <circle cx="41.200" cy="56" r="1.200" />
        </g>
        <path d="M14 60h5v2.500h-5zM37 60h5v2.500h-5z" fill="#2F190C" />
      </g>
    </Drawing>
  );
}

// Un par de castañuelas abiertas: por fuera, por dentro y el cordón que las une.
function Castanuelas() {
  return (
    <Drawing>
      <g strokeLinejoin="round" strokeLinecap="round">
        <g transform="translate(46 39) rotate(24) scale(0.92)">
          <path
            d="M-9 -17c-1-5 5-7 7-3 1 2 3 2 4 0 2-4 8-2 7 3 0 3 7 7 7 17C16 10 9 17 0 17S-16 10-16 0c0-10 7-14 7-17z"
            fill="#A8582B"
            stroke="#2F140A"
            strokeWidth="1.800"
          />
          <ellipse cx="0" cy="2" rx="10.500" ry="10" fill="#3A1A0B" />
          <path
            d="M-6.500 7.500c3.500 3.500 9.500 3.500 13 0"
            fill="none"
            stroke="#6E3418"
            strokeWidth="1.800"
          />
        </g>
        <g transform="translate(18 39) rotate(-24) scale(0.92)">
          <path
            d="M-9 -17c-1-5 5-7 7-3 1 2 3 2 4 0 2-4 8-2 7 3 0 3 7 7 7 17C16 10 9 17 0 17S-16 10-16 0c0-10 7-14 7-17z"
            fill="#7A3418"
            stroke="#2F140A"
            strokeWidth="1.800"
          />
          <path
            d="M-10.500 3c-0.500-5 2-8.500 5.500-10.500"
            fill="none"
            stroke="#C98458"
            strokeWidth="2.200"
          />
          <path d="M-11 8c4 6 18 6 22 0" fill="none" stroke="#5A2410" strokeWidth="1.400" />
        </g>
        <path
          d="M7.500 23C11 16 20 17 32 20 44 17 53 16 56.500 23"
          fill="none"
          stroke="#D62F22"
          strokeWidth="2.400"
        />
        <path
          d="M32 20C22 4 20 14 32 20 44 4 42 14 32 20M32 20l-3.500 11M32 20l3.500 11"
          fill="none"
          stroke="#D62F22"
          strokeWidth="2.200"
        />
        <circle cx="32" cy="20" r="2.200" fill="#A82018" />
      </g>
    </Drawing>
  );
}

const DRAWINGS = {
  cajon: Cajon,
  castanuelas: Castanuelas,
  guitarra: GuitarraEspanola,
  vihuela: Vihuela,
};

export function InstrumentIcon({ instrument }) {
  const Art = DRAWINGS[instrument.id];
  return Art ? <Art /> : instrument.emoji;
}
