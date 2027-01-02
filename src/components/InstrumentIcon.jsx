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

const LINE = '#4A2410';
const DARK = '#2F190C';
const CREAM = '#F3E6CF';

// Base común de los instrumentos de cuerda pulsada: cambia la caja, el mástil y las cuerdas.
function Plucked({
  body,
  wood,
  scale = 0.86,
  neckTop = 4,
  neckWidth = 7,
  neckEnd = 38,
  holeY = 43,
  holeRadius = 5.5,
  bridgeY = 58,
  strings,
  pegs,
  headHeight = 11,
  frets = true,
  stringWidth = 0.45,
  children,
}) {
  const left = 32 - neckWidth / 2;
  const headTop = neckTop - headHeight + 1;
  const pegGap = (headHeight - 3) / Math.max(pegs - 1, 1);
  const fretYs = [];
  for (let y = neckTop + 4.5, gap = 4.5; y < neckEnd - 6; y += gap, gap *= 0.9) fretYs.push(y);
  return (
    <Drawing>
      <g
        transform={`rotate(40 32 32) translate(${32 * (1 - scale)} ${32 * (1 - scale)}) scale(${scale})`}
      >
        {Array.from({ length: pegs }, (_, i) => (
          <g key={i} fill="#C9B48C">
            <circle cx={left - 2} cy={headTop + 1.5 + i * pegGap} r="1.2" />
            <circle cx={34 + neckWidth / 2} cy={headTop + 1.5 + i * pegGap} r="1.2" />
          </g>
        ))}
        <rect
          x={left - 1}
          y={headTop}
          width={neckWidth + 2}
          height={headHeight}
          rx="1.5"
          fill={LINE}
        />
        <path d={body} fill={wood} stroke="#6B2F12" strokeWidth="2" strokeLinejoin="round" />
        {children}
        <circle cx="32" cy={holeY} r={holeRadius} fill={DARK} stroke="#8A4B1F" strokeWidth="1.4" />
        <rect x={left} y={neckTop} width={neckWidth} height={neckEnd - neckTop} fill={DARK} />
        {frets &&
          fretYs.map((y) => (
            <path key={y} d={`M${left} ${y}h${neckWidth}`} stroke="#D9C7A3" strokeWidth="0.6" />
          ))}
        <rect x="25.5" y={bridgeY - 1} width="13" height="2.6" rx="0.8" fill={LINE} />
        {strings.map((x) => (
          <path
            key={x}
            d={`M${32 + x} ${neckTop}V${bridgeY}`}
            stroke="#FFF8E7"
            strokeWidth={stringWidth}
          />
        ))}
      </g>
    </Drawing>
  );
}

// Bajo del mariachi: caja enorme, mástil corto sin trastes y seis cuerdas gruesas.
const Guitarron = () => (
  <Plucked
    body="M32 20c-10 0-16 4-16 11 0 5 3 6 3 9 0 4-9 6-9 16 0 11 10 16 22 16s22-5 22-16c0-10-9-12-9-16 0-3 3-4 3-9 0-7-6-11-16-11z"
    wood="#E6B066"
    scale={0.8}
    neckTop={2}
    neckWidth={8}
    neckEnd={30}
    holeY={39}
    holeRadius={6.5}
    bridgeY={60}
    strings={[-3, -1.8, -0.6, 0.6, 1.8, 3]}
    stringWidth={0.7}
    pegs={3}
    frets={false}
  />
);

// Estrecha y tallada en una pieza: cinco órdenes (dos cuerdas simples y tres dobles).
const Jarana = () => (
  <Plucked
    body="M32 30c-5 0-8 2.500-8 7 0 3.500 1.500 4.500 1.500 7.500s-4 4.500-4 10.500c0 7 4.500 11 10.500 11s10.500-4 10.500-11c0-6-4-7.500-4-10.500s1.500-4 1.500-7.500c0-4.500-3-7-8-7z"
    wood="#C7773A"
    scale={0.88}
    neckTop={6}
    neckWidth={6.5}
    neckEnd={39}
    holeY={44}
    holeRadius={3.2}
    bridgeY={57}
    strings={[-2.6, -1.5, -0.9, -0.3, 0.3, 0.9, 1.5, 2.6]}
    stringWidth={0.3}
    pegs={4}
  />
);

// Tres pares de cuerdas bien separados.
const Tres = () => (
  <Plucked
    body="M32 28c-7.5 0-12 3.200-12 8.600 0 4.400 2.600 5.400 2.600 8.400 0 3-6.100 5-6.100 12.500 0 8 6.500 12 15.500 12s15.500-4 15.500-12c0-7.500-6.100-9.500-6.100-12.500 0-3 2.600-4 2.600-8.400 0-5.400-4.500-8.600-12-8.600z"
    wood="#C4622D"
    neckWidth={8}
    strings={[-3, -2.2, -0.4, 0.4, 2.2, 3]}
    stringWidth={0.5}
    pegs={3}
  />
);

// Silueta parecida a un violín y cinco pares de cuerdas.
const CuatroPuertorriqueno = () => (
  <Plucked
    body="M32 28c-6 0-12 2-12 8 0 3 2 4 0 6l4 1.500c1 2.500 1 4.500 0 7l-6 1.500c2 1.500-1.500 3-1.500 7.500 0 7 6.500 10 15.500 10s15.500-3 15.500-10c0-4.500-3.500-6-1.500-7.500l-6-1.500c-1-2.500-1-4.500 0-7l4-1.500c-2-2 0-3 0-6 0-6-6-8-12-8z"
    wood="#D9A04E"
    neckWidth={8}
    holeY={45}
    holeRadius={4.6}
    strings={[-3.3, -2.8, -1.7, -1.2, -0.25, 0.25, 1.2, 1.7, 2.8, 3.3]}
    stringWidth={0.28}
    pegs={5}
    headHeight={14}
  />
);

// Guitarra pequeña de cuatro cuerdas, con el golpeador oscuro sobre la tapa.
const CuatroVenezolano = () => (
  <Plucked
    body="M32 29c-7 0-11 3-11 8 0 4 2 5 2 7.500 0 2.500-5 4-5 10.500 0 6.500 6 10 14 10s14-3.500 14-10c0-6.500-5-8-5-10.500 0-2.500 2-3.500 2-7.500 0-5-4-8-11-8z"
    wood="#EBC07A"
    scale={0.8}
    neckTop={9}
    neckEnd={38}
    holeY={43}
    holeRadius={4.6}
    bridgeY={56}
    strings={[-2.4, -0.8, 0.8, 2.4]}
    stringWidth={0.6}
    pegs={2}
    headHeight={9}
  >
    <path d="M24 36c2-5 14-5 16 0 1 4-1 7-1 11-3 3-11 3-14 0 0-4-2-7-1-11z" fill="#8A4B1F" />
  </Plucked>
);

// Muy pequeño, de caja redondeada y clavijero largo para sus diez cuerdas.
const Charango = () => (
  <Plucked
    body="M32 36c-5.500 0-9 2-9 6 0 2.500 1 3.500 1 5s-3.500 3.500-3.500 8.500c0 6.500 5 9.500 11.500 9.500s11.500-3 11.500-9.500c0-5-3.500-7-3.500-8.500s1-2.500 1-5c0-4-3.500-6-9-6z"
    wood="#B5652E"
    scale={0.84}
    neckTop={13}
    neckWidth={8}
    neckEnd={43}
    holeY={48}
    holeRadius={3.6}
    bridgeY={58}
    strings={[-3.3, -2.8, -1.7, -1.2, -0.25, 0.25, 1.2, 1.7, 2.8, 3.3]}
    stringWidth={0.28}
    pegs={5}
    headHeight={17}
  />
);

// Teclas de madera de mayor a menor, cajones resonadores y dos baquetas.
function Marimba() {
  const bars = Array.from({ length: 9 }, (_, i) => ({ x: 4 + i * 6.3, h: 21 - i * 1.4 }));
  return (
    <Drawing>
      <path d="M9 36l-3 24M55 32l3 28M8 52h48" stroke={LINE} strokeWidth="2.4" />
      {bars.map(({ x, h }) => (
        <g key={x}>
          <path
            d={`M${x + 0.6} 34h4.2l-0.8 ${h - 6}h-2.600z`}
            fill="#8A4B1F"
            stroke={LINE}
            strokeWidth="0.7"
          />
          <rect
            x={x}
            y={28 - h / 2}
            width="5.4"
            height={h}
            rx="0.8"
            fill="#D98A3D"
            stroke={LINE}
            strokeWidth="1"
          />
        </g>
      ))}
      <path d="M3 24l58 -0.500M3 32.500l58 -1" stroke="#F3E0B8" strokeWidth="0.9" />
      <path d="M14 4l14 17M52 3L39 20" stroke="#E9C48B" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="28.5" cy="21.5" r="3.2" fill="#A93226" stroke={LINE} strokeWidth="0.8" />
      <circle cx="38.5" cy="20.5" r="3.2" fill="#A93226" stroke={LINE} strokeWidth="0.8" />
    </Drawing>
  );
}

// Tambor visto de frente, con su parche y su aro.
function Drum({ x, top, rx, height, taper = 2, shell, hoop = '#B8BCC2', children }) {
  const ry = rx * 0.34;
  const low = rx - taper;
  return (
    <g stroke={LINE} strokeWidth="1.3" strokeLinejoin="round">
      <path
        d={`M${x - rx} ${top}L${x - low} ${top + height}A${low} ${low * 0.34} 0 0 0 ${x + low} ${top + height}L${x + rx} ${top}z`}
        fill={shell}
      />
      {children}
      <path
        d={`M${x - rx} ${top}v3.500A${rx} ${ry} 0 0 0 ${x + rx} ${top + 3.5}v-3.500z`}
        fill={hoop}
      />
      <ellipse cx={x} cy={top} rx={rx} ry={ry} fill={CREAM} />
    </g>
  );
}

// Dos tambores pequeños unidos: el macho y la hembra.
const Bongo = () => (
  <Drawing>
    <rect x="25" y="32" width="12" height="9" fill={DARK} />
    <Drum x={17.5} top={22} rx={13.5} height={25} shell="#C0392B" />
    <Drum x={47} top={23} rx={14.8} height={24} shell="#C0392B" />
    <path
      d="M10 30v14M24.500 30v14M39 31v13M55 31v13"
      stroke="#D5D8DC"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
  </Drawing>
);

// Dos palos cilíndricos de madera, uno sobre otro.
const Claves = () => (
  <Drawing>
    {[-38, 42].map((angle) => (
      <g key={angle} transform={`rotate(${angle} 32 32)`}>
        <rect
          x="4"
          y="27"
          width="56"
          height="10"
          rx="5"
          fill="#B5562B"
          stroke={LINE}
          strokeWidth="1.6"
        />
        <path d="M10 30h38" stroke="#E3A070" strokeWidth="1.8" strokeLinecap="round" />
        <ellipse cx="57" cy="32" rx="2" ry="3.800" fill="#D98A5A" />
      </g>
    ))}
  </Drawing>
);

// Calabaza alargada con ranuras y su raspador de púas.
const Guiro = () => (
  <Drawing>
    <g transform="rotate(-38 32 32)" strokeLinejoin="round" strokeLinecap="round">
      <path
        d="M4 34c0-9 9-13 20-12 10 1 17 5 27 6 5 0.500 9 1 9 4s-5 4-10 4.500c-9 1-16 7-26 8.500C13 46.500 4 43 4 34z"
        fill="#C98A3C"
        stroke={LINE}
        strokeWidth="1.8"
      />
      <path
        d="M14 27v13M18 26v15M22 26v15M26 26.500v14M30 27v13M34 28v11M38 29v9M42 30v7"
        stroke="#6B3A17"
        strokeWidth="1.700"
      />
      <path d="M26 15h20" stroke={LINE} strokeWidth="4.500" />
      <path d="M18 9v12M21 9v12M24 9v12M18 15h8" stroke="#8D949C" strokeWidth="1.300" />
    </g>
  </Drawing>
);

// Cilindro de metal perforado, con asa y raspador.
const Guira = () => (
  <Drawing>
    <g transform="rotate(18 32 32)" strokeLinejoin="round" strokeLinecap="round">
      <path d="M17 19h-7v25h7" fill="none" stroke="#7C848C" strokeWidth="3" />
      <path
        d="M17 9l4-5h14l4 5v46l-4 5H21l-4-5z"
        fill="#C9CED4"
        stroke="#59616A"
        strokeWidth="1.800"
      />
      <path d="M17 9h22M17 55h22" stroke="#59616A" strokeWidth="1.300" />
      <path d="M21.500 12v40" stroke="#F4F6F8" strokeWidth="2.200" />
      {Array.from({ length: 10 }, (_, i) => (
        <path
          key={i}
          d={`M25.500 ${14 + i * 4}h10`}
          stroke="#6F7780"
          strokeWidth="1.600"
          strokeDasharray="0.1 3.200"
        />
      ))}
      <path d="M52 34v17" stroke="#8A4B1F" strokeWidth="5" />
      <path d="M48 18v9h8v-9M52 18v14" fill="none" stroke="#59616A" strokeWidth="1.400" />
    </g>
  </Drawing>
);

// Caña con ranuras y un trinche de alambre.
const Guacharaca = () => (
  <Drawing>
    <g strokeLinecap="round" strokeLinejoin="round">
      <g transform="rotate(-35 32 32)">
        <rect
          x="1"
          y="30"
          width="62"
          height="10"
          rx="4"
          fill="#D9B45B"
          stroke="#6B4A17"
          strokeWidth="1.700"
        />
        <ellipse cx="59.500" cy="35" rx="2" ry="3.300" fill="#6B4A17" />
        {Array.from({ length: 13 }, (_, i) => (
          <path key={i} d={`M${9 + i * 3.4} 30.800v5`} stroke="#6B4A17" strokeWidth="1.500" />
        ))}
      </g>
      <g transform="rotate(28 22 16)">
        <path d="M22 2v11" stroke="#8A4B1F" strokeWidth="5" />
        <path
          d="M17 25v-7h10v7M22 15v10M19.500 18v7M24.500 18v7"
          fill="none"
          stroke="#6F7780"
          strokeWidth="1.300"
        />
      </g>
    </g>
  </Drawing>
);

// Flauta vertical de caña: muesca arriba, seis agujeros y ataduras.
const Quena = () => (
  <Drawing>
    <g transform="rotate(38 32 32)" strokeLinejoin="round">
      <path d="M27.500 0h9v64h-9z" fill="#DDB867" stroke="#6B4A17" strokeWidth="1.700" />
      <path d="M29.800 0h4.400v3.500c0 2.500-4.400 2.500-4.400 0z" fill={DARK} />
      <path
        d="M27.500 9h9M27.500 11.500h9M27.500 57h9M27.500 59.500h9"
        stroke="#B03A2E"
        strokeWidth="1.800"
      />
      {[20, 26, 32, 38, 44, 50].map((y) => (
        <circle key={y} cx="32" cy={y} r="1.800" fill={DARK} />
      ))}
    </g>
  </Drawing>
);

// Tubos de caña de mayor a menor, en dos hileras atadas.
function Zampona() {
  const tubes = Array.from({ length: 7 }, (_, i) => ({ x: 6 + i * 7.4, h: 50 - i * 5.2 }));
  return (
    <Drawing>
      <g stroke="#6B4A17" strokeWidth="1.200">
        {tubes.map(({ x, h }) => (
          <rect key={x} x={x + 3} y="5" width="6.400" height={h - 3} rx="2" fill="#B98E3F" />
        ))}
        {tubes.map(({ x, h }) => (
          <g key={x}>
            <rect x={x} y="9" width="6.800" height={h} rx="2" fill="#E3C272" />
            <ellipse cx={x + 3.4} cy="10.500" rx="2.300" ry="1.200" fill={DARK} stroke="none" />
          </g>
        ))}
      </g>
      <path d="M5 21h54" stroke="#B03A2E" strokeWidth="4" />
      <path d="M6 21h52" stroke="#F4D03F" strokeWidth="1.200" strokeDasharray="2 2" />
    </Drawing>
  );
}

// Fol (bolsa) de terciopelo, roncón al hombro, soplete y punteiro con agujeros.
const Gaita = () => (
  <Drawing>
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M36 30L55 5" stroke={DARK} strokeWidth="5.500" />
      <path
        d="M45 18.200l1.500-2M52 9l1.500-2"
        stroke={CREAM}
        strokeWidth="6.500"
        strokeLinecap="butt"
      />
      <path d="M25 28L19 12" stroke={DARK} strokeWidth="4" />
      <path d="M19 12l-1.500-4" stroke={CREAM} strokeWidth="3" />
      <path d="M17 42L9 59" stroke={DARK} strokeWidth="5" />
      <path d="M7.500 62l2-4" stroke={CREAM} strokeWidth="5.500" />
      <path d="M15.500 45.500v0M13.800 49v0M12 52.700v0" stroke={CREAM} strokeWidth="1.700" />
      <path
        d="M14 41c-3-7 3-14 13-15 12-1 27 2 31 12 3 9-5 17-17 17-11 0-15-5-19-9-3-2-6-2-8-5z"
        fill="#9B1B30"
        stroke="#4A0D18"
        strokeWidth="1.800"
      />
      <path d="M24 32c8-3 20-2 27 5" fill="none" stroke="#D1566B" strokeWidth="2" />
      <path
        d="M24 48c6 5 24 8 32-4"
        fill="none"
        stroke="#F4C542"
        strokeWidth="3.500"
        strokeDasharray="0.800 2.200"
        strokeLinecap="butt"
      />
    </g>
  </Drawing>
);

// Fuelle plegado con una caja de botones a cada lado.
function Squeezebox({ side, trim, bellows, edge, tilt = 0, sideWidth, boxTop, boxHeight }) {
  const folds = 7;
  const inner = 64 - 2 * (3 + sideWidth);
  const buttons = [];
  for (let c = 0; c < 2; c += 1) for (let r = 0; r < 6; r += 1) buttons.push([c, r]);
  return (
    <Drawing>
      <g transform={`rotate(${tilt} 32 32)`} strokeLinejoin="round">
        {Array.from({ length: folds }, (_, i) => {
          const w = inner / folds;
          const x = 3 + sideWidth + i * w;
          return (
            <path
              key={i}
              d={`M${x} ${boxTop + 4}l${w / 2}-3 ${w / 2} 3v${boxHeight - 8}l-${w / 2} 3-${w / 2}-3z`}
              fill={i % 2 ? bellows : edge}
              stroke={DARK}
              strokeWidth="0.800"
            />
          );
        })}
        {[3, 61 - sideWidth].map((x) => (
          <g key={x}>
            <rect
              x={x}
              y={boxTop}
              width={sideWidth}
              height={boxHeight}
              rx="2"
              fill={side}
              stroke={DARK}
              strokeWidth="1.500"
            />
            <rect
              x={x + 2}
              y={boxTop + 2}
              width={sideWidth - 4}
              height={boxHeight - 4}
              rx="1"
              fill="none"
              stroke={trim}
              strokeWidth="0.800"
            />
            {buttons.map(([c, r]) => (
              <circle
                key={`${c}-${r}`}
                cx={x + sideWidth / 2 - 2 + c * 4}
                cy={boxTop + 6 + (r * (boxHeight - 12)) / 5}
                r="1.400"
                fill="#FFF8E7"
              />
            ))}
          </g>
        ))}
      </g>
    </Drawing>
  );
}

// Acordeón de botones, el del vallenato y el merengue típico.
const Acordeon = () => (
  <Squeezebox
    side="#C0392B"
    trim="#F4D03F"
    bellows="#F4D03F"
    edge="#2E6DA4"
    sideWidth={14}
    boxTop={10}
    boxHeight={44}
    tilt={-8}
  />
);

// Cajas cuadradas y oscuras con un fuelle largo.
const Bandoneon = () => (
  <Squeezebox
    side="#2B1B17"
    trim="#C9A25B"
    bellows="#5B4A42"
    edge="#8C7568"
    sideWidth={13}
    boxTop={19}
    boxHeight={27}
  />
);

// Tambor grande de tronco, con aros de madera, parche de cuero y cuerdas en zigzag.
const Bombo = () => (
  <Drawing>
    <Drum x={32} top={20} rx={24} height={32} taper={0} shell="#8A4B1F" hoop="#D9A866">
      <path
        d="M8 23l6 31 6-28 6 32 6-31 6 31 6-32 6 28 6-31"
        fill="none"
        stroke={CREAM}
        strokeWidth="1.500"
      />
      <path d="M8 49v4A24 8.200 0 0 0 56 53v-4A24 8.200 0 0 1 8 49z" fill="#D9A866" />
    </Drum>
    <path d="M6 4l22 14M56 3L40 17" stroke="#C98A3C" strokeWidth="2.400" strokeLinecap="round" />
    <circle cx="28.500" cy="18.500" r="4" fill={CREAM} stroke={LINE} strokeWidth="1" />
    <path d="M40 17l-3 2.500" stroke={LINE} strokeWidth="2.400" strokeLinecap="round" />
  </Drawing>
);

// Los tres tambores en forma de barril: chico, repique y piano.
function Candombe() {
  const barrel = (x, top, r, h, color) => (
    <g key={x} stroke={DARK} strokeWidth="1.300" strokeLinejoin="round">
      <path
        d={`M${x - r} ${top}c-${r * 0.5} ${h * 0.4} ${-r * 0.1} ${h * 0.75} ${r * 0.4} ${h}h${r * 1.2}c${r * 0.5}-${h * 0.25} ${r * 0.9}-${h * 0.6} ${r * 0.4}-${h}z`}
        fill={color}
      />
      <path
        d={`M${x - r * 1.16} ${top + h * 0.34}q${r * 1.16} ${r * 0.5} ${r * 2.32} 0M${x - r * 1.05} ${top + h * 0.6}q${r * 1.05} ${r * 0.45} ${r * 2.1} 0`}
        fill="none"
        stroke="#F4D03F"
        strokeWidth="2"
      />
      <ellipse cx={x} cy={top} rx={r} ry={r * 0.34} fill={CREAM} />
    </g>
  );
  return (
    <Drawing>
      {barrel(49, 15, 10.5, 42, '#2E6DA4')}
      {barrel(11.5, 23, 7, 34, '#2E8B57')}
      {barrel(29, 19, 8.5, 40, '#C0392B')}
    </Drawing>
  );
}

const DRAWINGS = {
  guitarra: GuitarraEspanola,
  castanuelas: Castanuelas,
  cajon: Cajon,
  vihuela: Vihuela,
  guitarron: Guitarron,
  jarana: Jarana,
  marimba: Marimba,
  tres: Tres,
  bongo: Bongo,
  claves: Claves,
  guiro: Guiro,
  'cuatro-pr': CuatroPuertorriqueno,
  guira: Guira,
  acordeon: Acordeon,
  guacharaca: Guacharaca,
  cuatro: CuatroVenezolano,
  quena: Quena,
  charango: Charango,
  zampona: Zampona,
  gaita: Gaita,
  bandoneon: Bandoneon,
  bombo: Bombo,
  candombe: Candombe,
};

export function InstrumentIcon({ instrument }) {
  const Art = DRAWINGS[instrument.id];
  return Art ? <Art /> : instrument.emoji;
}

// Dibujo de una canción: el de su instrumento, si lo tiene, o su emoji.
export function SongIcon({ song }) {
  return song.instrument ? <InstrumentIcon instrument={{ id: song.instrument }} /> : song.emoji;
}
