/**
 * Canvas-based color extraction and WCAG contrast utilities.
 */

const DEFAULT_PALETTE = {
  primary: '#f97316',
  primaryLight: '#fed7aa',
  primaryDark: '#c2410c',
  accent: '#fb923c',
  secondary: '#f59e0b',
  onPrimary: '#ffffff',
};

/**
 * Convert RGB channels (0-255) to uppercase/lowercase 6-digit HEX string.
 */
export function rgbToHex(r, g, b) {
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((x) => x.toString(16).padStart(2, '0'))
      .join('')
  );
}

/**
 * Parse a #RRGGBB hex string into { r, g, b }.
 */
export function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

/**
 * Mix two RGB colors by weight (0 = colorA, 1 = colorB).
 */
function mixRgb(colorA, colorB, weight) {
  return {
    r: Math.round(colorA.r * (1 - weight) + colorB.r * weight),
    g: Math.round(colorA.g * (1 - weight) + colorB.g * weight),
    b: Math.round(colorA.b * (1 - weight) + colorB.b * weight),
  };
}

/**
 * Euclidean distance between two RGB colors.
 */
function colorDistance(a, b) {
  const dr = a.r - b.r;
  const dg = a.g - b.g;
  const db = a.b - b.b;
  return Math.sqrt(dr * dr + dg * dg + db * db);
}

/**
 * Calculate saturation (0-1) of an RGB color to prefer vibrant brand colors.
 */
function getSaturation({ r, g, b }) {
  const max = Math.max(r, g, b) / 255;
  const min = Math.min(r, g, b) / 255;
  if (max === min) return 0;
  const l = (max + min) / 2;
  const d = max - min;
  return l > 0.5 ? d / (2 - max - min) : d / (max + min);
}

/**
 * Calculate WCAG 2.1 relative luminance for an RGB color.
 */
export function getRelativeLuminance({ r, g, b }) {
  const toLinear = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

/**
 * Return crisp white (#ffffff) or dark slate (#0f172a) based on highest WCAG contrast ratio.
 */
export function getOnPrimaryColor(hex) {
  const rgb = hexToRgb(hex);
  const lum = getRelativeLuminance(rgb);
  const whiteLum = 1.0;
  const slateLum = getRelativeLuminance({ r: 15, g: 23, b: 42 });

  const contrastWhite = (whiteLum + 0.05) / (lum + 0.05);
  const contrastSlate = (lum + 0.05) / (slateLum + 0.05);

  return contrastWhite >= contrastSlate ? '#ffffff' : '#0f172a';
}

/**
 * Shift hue of an RGB color slightly to generate a harmonious fallback accent.
 */
function shiftColor(rgb, amount = 35) {
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      default:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }

  h = (h + amount / 360) % 1;
  if (h < 0) h += 1;

  const hue2rgb = (p, q, t) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };

  if (s === 0) {
    const v = Math.round(l * 255);
    return { r: v, g: v, b: v };
  }

  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return {
    r: Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, h) * 255),
    b: Math.round(hue2rgb(p, q, h - 1 / 3) * 255),
  };
}

/**
 * Derive light, dark, and WCAG-safe onPrimary tokens from a single primary HEX.
 */
export function deriveShadesFromPrimary(primaryHex) {
  const primaryRgb = hexToRgb(primaryHex);
  const lightRgb = mixRgb(primaryRgb, { r: 255, g: 255, b: 255 }, 0.82);
  const darkRgb = mixRgb(primaryRgb, { r: 15, g: 23, b: 42 }, 0.24);

  return {
    primary: primaryHex,
    primaryLight: rgbToHex(lightRgb.r, lightRgb.g, lightRgb.b),
    primaryDark: rgbToHex(darkRgb.r, darkRgb.g, darkRgb.b),
    onPrimary: getOnPrimaryColor(primaryHex),
  };
}

/**
 * Apply a color harmony transformation on top of an extracted base palette.
 */
export function applyHarmonyMode(basePalette, mode) {
  if (!basePalette || mode === 'extracted') return basePalette;

  const primaryRgb = hexToRgb(basePalette.primary);

  if (mode === 'complementary') {
    const comp = shiftColor(primaryRgb, 180);
    const split = shiftColor(primaryRgb, 150);
    return {
      ...basePalette,
      accent: rgbToHex(comp.r, comp.g, comp.b),
      secondary: rgbToHex(split.r, split.g, split.b),
    };
  }

  if (mode === 'analogous') {
    const warm = shiftColor(primaryRgb, 30);
    const cool = shiftColor(primaryRgb, -30);
    return {
      ...basePalette,
      accent: rgbToHex(warm.r, warm.g, warm.b),
      secondary: rgbToHex(cool.r, cool.g, cool.b),
    };
  }

  if (mode === 'triadic') {
    const triad1 = shiftColor(primaryRgb, 120);
    const triad2 = shiftColor(primaryRgb, -120);
    return {
      ...basePalette,
      accent: rgbToHex(triad1.r, triad1.g, triad1.b),
      secondary: rgbToHex(triad2.r, triad2.g, triad2.b),
    };
  }

  return basePalette;
}

/**
 * Simple K-Means clustering on sampled RGB pixels.
 */
function kMeansCluster(pixels, k = 5, iterations = 8) {
  if (pixels.length === 0) return [];

  // Deterministic initialization by picking evenly spaced pixels
  const centroids = [];
  const step = Math.max(1, Math.floor(pixels.length / k));
  for (let i = 0; i < k; i++) {
    const p = pixels[Math.min(i * step, pixels.length - 1)];
    centroids.push({ r: p.r, g: p.g, b: p.b });
  }

  let assignments = new Array(pixels.length).fill(0);

  for (let iter = 0; iter < iterations; iter++) {
    const sums = Array.from({ length: k }, () => ({ r: 0, g: 0, b: 0, count: 0 }));

    for (let i = 0; i < pixels.length; i++) {
      const p = pixels[i];
      let bestIdx = 0;
      let bestDist = Infinity;
      for (let c = 0; c < k; c++) {
        const d = colorDistance(p, centroids[c]);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = c;
        }
      }
      assignments[i] = bestIdx;
      sums[bestIdx].r += p.r;
      sums[bestIdx].g += p.g;
      sums[bestIdx].b += p.b;
      sums[bestIdx].count += 1;
    }

    for (let c = 0; c < k; c++) {
      if (sums[c].count > 0) {
        centroids[c] = {
          r: Math.round(sums[c].r / sums[c].count),
          g: Math.round(sums[c].g / sums[c].count),
          b: Math.round(sums[c].b / sums[c].count),
        };
      }
    }
  }

  const counts = new Array(k).fill(0);
  for (const a of assignments) counts[a]++;

  return centroids
    .map((color, idx) => ({
      color,
      count: counts[idx],
      saturation: getSaturation(color),
    }))
    .filter((cluster) => cluster.count > 0)
    .sort((a, b) => {
      // Weight frequency with saturation so vibrant brand colors win over muted grays
      const scoreA = a.count * (0.6 + a.saturation * 1.4);
      const scoreB = b.count * (0.6 + b.saturation * 1.4);
      return scoreB - scoreA;
    });
}

/**
 * Build a full theme palette from an HTMLImageElement using an offscreen Canvas.
 */
function extractPaletteFromImage(img) {
  const size = 96;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  if (!ctx) return DEFAULT_PALETTE;

  ctx.clearRect(0, 0, size, size);
  ctx.drawImage(img, 0, 0, size, size);

  const { data } = ctx.getImageData(0, 0, size, size);
  const validPixels = [];
  const fallbackPixels = [];

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const a = data[i + 3];

    // Ignore transparent or semi-transparent pixels
    if (a < 128) continue;

    fallbackPixels.push({ r, g, b });

    // Ignore near-white (R,G,B > 240) and near-black (R,G,B < 20)
    const isNearWhite = r > 240 && g > 240 && b > 240;
    const isNearBlack = r < 20 && g < 20 && b < 20;
    if (isNearWhite || isNearBlack) continue;

    validPixels.push({ r, g, b });
  }

  const sourcePixels = validPixels.length >= 10 ? validPixels : fallbackPixels;
  if (sourcePixels.length === 0) return DEFAULT_PALETTE;

  const clusters = kMeansCluster(sourcePixels, 5, 8);
  if (clusters.length === 0) return DEFAULT_PALETTE;

  const primaryRgb = clusters[0].color;

  // Pick accent & secondary that are visually distinct from primary
  const distinctClusters = clusters.slice(1).filter(
    (c) => colorDistance(c.color, primaryRgb) > 36
  );

  const accentRgb = distinctClusters[0]?.color || shiftColor(primaryRgb, 32);

  const secondaryCluster = distinctClusters.find(
    (c) => colorDistance(c.color, accentRgb) > 36
  );
  const secondaryRgb = secondaryCluster?.color || shiftColor(primaryRgb, -35);

  const primary = rgbToHex(primaryRgb.r, primaryRgb.g, primaryRgb.b);
  const lightRgb = mixRgb(primaryRgb, { r: 255, g: 255, b: 255 }, 0.82);
  const darkRgb = mixRgb(primaryRgb, { r: 15, g: 23, b: 42 }, 0.24);

  return {
    primary,
    primaryLight: rgbToHex(lightRgb.r, lightRgb.g, lightRgb.b),
    primaryDark: rgbToHex(darkRgb.r, darkRgb.g, darkRgb.b),
    accent: rgbToHex(accentRgb.r, accentRgb.g, accentRgb.b),
    secondary: rgbToHex(secondaryRgb.r, secondaryRgb.g, secondaryRgb.b),
    onPrimary: getOnPrimaryColor(primary),
  };
}

/**
 * Extract theme palette from an image URL, data URL, or SVG string.
 */
export function extractColorsFromSource(source) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      try {
        const palette = extractPaletteFromImage(img);
        resolve(palette);
      } catch (err) {
        reject(err);
      }
    };

    img.onerror = () => {
      reject(new Error('Failed to load image for color extraction.'));
    };

    img.src = source;
  });
}

/**
 * Read a user-uploaded File (PNG, JPG, SVG) into a data URL and extract its palette.
 */
export function extractColorsFromFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const dataUrl = event.target?.result;
        if (typeof dataUrl !== 'string') {
          reject(new Error('Invalid file data.'));
          return;
        }
        const palette = await extractColorsFromSource(dataUrl);
        resolve({ dataUrl, palette });
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error('Could not read uploaded file.'));
    reader.readAsDataURL(file);
  });
}
