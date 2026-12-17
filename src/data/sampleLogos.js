const svgToDataUri = (svg) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;

export const SAMPLE_LOGOS = [
  {
    id: 'sunset-orange',
    name: 'Sunset Orange',
    brandName: 'Solstice AI',
    src: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
        <rect x="6" y="6" width="84" height="84" rx="22" fill="#f97316"/>
        <circle cx="48" cy="44" r="20" fill="#fbbf24"/>
        <path d="M18 66 C32 52, 64 52, 78 66 L78 76 C78 80, 74 84, 70 84 L26 84 C22 84, 18 80, 18 76 Z" fill="#ea580c"/>
        <circle cx="66" cy="28" r="6" fill="#fde047"/>
      </svg>
    `),
  },
  {
    id: 'ocean-blue',
    name: 'Ocean Blue',
    brandName: 'TideFlow',
    src: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
        <rect x="6" y="6" width="84" height="84" rx="22" fill="#0284c7"/>
        <path d="M20 52 C32 36, 44 64, 58 46 C66 36, 74 44, 78 52 L78 72 C78 78, 72 82, 66 82 L30 82 C24 82, 20 78, 20 72 Z" fill="#38bdf8"/>
        <circle cx="36" cy="30" r="10" fill="#06b6d4"/>
        <circle cx="64" cy="32" r="7" fill="#bae6fd"/>
      </svg>
    `),
  },
  {
    id: 'emerald-green',
    name: 'Emerald Green',
    brandName: 'Verdant',
    src: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
        <rect x="6" y="6" width="84" height="84" rx="22" fill="#10b981"/>
        <path d="M48 20 C66 26, 74 44, 66 62 C58 76, 38 76, 30 62 C22 44, 30 26, 48 20 Z" fill="#34d399"/>
        <path d="M48 26 L48 72 M48 44 L60 36 M48 54 L36 46" stroke="#065f46" stroke-width="5" stroke-linecap="round"/>
        <circle cx="68" cy="26" r="6" fill="#a7f3d0"/>
      </svg>
    `),
  },
  {
    id: 'royal-purple',
    name: 'Royal Purple',
    brandName: 'NebulaOps',
    src: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
        <rect x="6" y="6" width="84" height="84" rx="22" fill="#7c3aed"/>
        <polygon points="48,18 68,48 48,78 28,48" fill="#a855f7"/>
        <circle cx="48" cy="48" r="11" fill="#ec4899"/>
        <circle cx="70" cy="26" r="5" fill="#f472b6"/>
      </svg>
    `),
  },
];
