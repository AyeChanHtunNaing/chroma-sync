# ChromaSync — Dynamic Brand Theming with React & Tailwind CSS

ChromaSync is a React + Tailwind CSS application that extracts a brand's color palette from any uploaded logo (PNG, JPG, or SVG) or built-in sample logo using the HTML5 Canvas API, binds those colors to CSS custom properties, and updates a live SaaS dashboard preview in real time with WCAG-compliant text contrast.

---

## Tech Stack

- **React 19** (`react`, `react-dom`) — functional components & hooks
- **Tailwind CSS v4** (`tailwindcss`, `@tailwindcss/vite`) — utility-first styling with CSS variable bindings
- **Lucide React** (`lucide-react`) — UI icons
- **Vite 6** (`vite`, `@vitejs/plugin-react`) — dev server & production bundler
- **HTML5 Canvas API** — zero-dependency client-side color extraction

---

## Project Structure

```text
chroma-sync/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── data/
    │   └── sampleLogos.js
    ├── utils/
    │   └── colorExtraction.js
    └── components/
        ├── ControlBar.jsx
        ├── ColorSwatches.jsx
        └── LivePreviewDashboard.jsx
```

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Build for production
npm run build
```

---

## Step-by-Step Implementation Guide

### Step 1: Configure Vite & Tailwind CSS v4

1. In `package.json`, include `react`, `react-dom`, and `lucide-react` under `dependencies`, and `vite`, `@vitejs/plugin-react`, `tailwindcss`, and `@tailwindcss/vite` under `devDependencies`.
2. Register the React and Tailwind plugins in `vite.config.js`:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

3. Import Tailwind in `src/index.css` using `@import "tailwindcss";` and set the base font family.

---

### Step 2: Build the Canvas Color Extraction & WCAG Contrast Utility (`src/utils/colorExtraction.js`)

Instead of relying on external color-extraction libraries, `colorExtraction.js` uses an offscreen HTML5 `<canvas>` element:

1. **Load Image onto Canvas**:
   - `extractColorsFromSource(source)` loads an image URL or Data URI into an `Image` element (`crossOrigin = 'anonymous'`).
   - `extractColorsFromFile(file)` reads an uploaded `File` via `FileReader.readAsDataURL` and passes the Data URI to `extractColorsFromSource`.
   - `extractPaletteFromImage(img)` draws the image onto a `96x96` offscreen canvas and reads pixel data with `ctx.getImageData(0, 0, 96, 96)`.

2. **Filter Out Non-Brand Pixels**:
   - Ignore transparent or semi-transparent pixels (`alpha < 128`).
   - Ignore near-white pixels (`r > 240 && g > 240 && b > 240`) and near-black pixels (`r < 20 && g < 20 && b < 20`) so logos on solid backgrounds still yield their true brand colors.
   - Keep a `fallbackPixels` list in case a monochrome logo has fewer than 10 non-neutral pixels.

3. **K-Means Color Clustering**:
   - `kMeansCluster(pixels, k = 5, iterations = 8)` groups pixels into 5 clusters and scores each cluster by `count * (0.6 + saturation * 1.4)` so vibrant brand colors rank above muted grays.
   - The top cluster becomes `--primary`.
   - Distinct clusters (`colorDistance > 36`) become `--accent` and `--secondary` (falling back to `shiftColor` hue-rotation if the logo is single-color).
   - `--primary-light` mixes primary 82% toward `#ffffff`, and `--primary-dark` mixes primary 24% toward `#0f172a`.

4. **WCAG 2.1 Relative Luminance (`--on-primary`)**:
   - `getRelativeLuminance({ r, g, b })` computes linear sRGB luminance.
   - `getOnPrimaryColor(hex)` compares the WCAG contrast ratio against `#ffffff` (`L = 1.0`) and dark slate `#0f172a`, returning whichever provides the higher contrast.

---

### Step 3: Create Built-in Sample SVG Logos (`src/data/sampleLogos.js`)

Define `SAMPLE_LOGOS` with 4 encoded SVG data URIs (`svgToDataUri`) so users can test theme switching immediately:
- **Sunset Orange** (`Solstice AI`)
- **Ocean Blue** (`TideFlow`)
- **Emerald Green** (`Verdant`)
- **Royal Purple** (`NebulaOps`)

---

### Step 4: Build the UI Components

1. **`src/components/ControlBar.jsx`**:
   - Provides a drag-and-drop and click-to-browse file zone accepting `.png`, `.jpg`, `.jpeg`, and `.svg` files.
   - Renders the 4 sample logo buttons, highlighting the active sample with `border-[var(--primary)]` and `bg-[var(--primary-light)]/30`.

2. **`src/components/ColorSwatches.jsx`**:
   - Displays 6 extracted swatch pills: `Primary`, `Primary Light`, `Primary Dark`, `Accent`, `Secondary`, and `On Primary`.
   - Clicking any pill copies its uppercase HEX code via `navigator.clipboard.writeText` and shows a checkmark icon.

3. **`src/components/LivePreviewDashboard.jsx`**:
   - Renders a realistic mini SaaS interface bound to the CSS variables with `transition-colors duration-500`:
     - **Browser Chrome & Navbar**: Displays the active logo, `brandName`, navigation links, and a `Get Started` button (`bg-[var(--primary)] text-[var(--on-primary)]`).
     - **Hero Section**: Subtle tinted gradient using `color-mix(in srgb, var(--primary-light) 35%, white)`, headline accent, and primary/secondary CTAs.
     - **3 Feature Cards**: Icon badges styled with `--primary-light`, `--accent`, and `--secondary`.
     - **Growth Plan Pricing Card**: Highlighted with `border-2 border-[var(--primary)]`, `Most Popular` badge, checklist icons, and full-width CTA.
     - **Analytics Progress Card**: Progress bars for `Conversion Lift` (84%), `Brand Consistency` (96%), and `Accessibility Score` (100%) colored with `--primary`, `--accent`, and `--secondary`.

---

### Step 5: Wire Dynamic CSS Variables & Toast in `src/App.jsx`

1. Maintain state for `selectedSampleId`, `activeLogoSrc`, `brandName`, `palette`, `isExtracting`, `error`, `copiedKey`, and `toastHex`.
2. On mount (and on sample selection or file upload), run `extractColorsFromSource` / `extractColorsFromFile` and update `palette`.
3. Apply the extracted colors directly as CSS custom properties on the root wrapper:

```jsx
const cssVars = {
  '--primary': palette.primary,
  '--primary-light': palette.primaryLight,
  '--primary-dark': palette.primaryDark,
  '--accent': palette.accent,
  '--secondary': palette.secondary,
  '--on-primary': palette.onPrimary,
};
```

4. Render a floating `"Copied <HEX> to clipboard!"` toast notification for 2 seconds whenever a swatch pill or **Copy CSS** is clicked.

---

## Deep Dive: How Color Changes Are Implemented

This section explains the full color pipeline in ChromaSync—from raw pixels to smooth UI transitions.

### 1. Canvas Pixel Sampling & Filtering (`extractPaletteFromImage`)
- Uploaded or sample logos are drawn onto a `96x96` offscreen `<canvas>` via `ctx.drawImage(img, 0, 0, 96, 96)`.
- `ctx.getImageData(0, 0, 96, 96)` returns a flat `Uint8ClampedArray` of `[R, G, B, A, ...]` values.
- **Noise filtering**:
  - Transparent pixels (`alpha < 128`) are skipped.
  - Near-white (`R, G, B > 240`) and near-black (`R, G, B < 20`) pixels are excluded so logos on white or dark backgrounds do not skew the brand palette.

### 2. Saturation-Weighted K-Means Clustering (`kMeansCluster`)
- Filtered pixels are grouped into `k = 5` clusters over `8` iterations using Euclidean RGB distance (`colorDistance`).
- Each cluster is ranked by `count * (0.6 + saturation * 1.4)` so vibrant brand colors win over muted grays.
- The top cluster becomes `--primary`; visually distinct clusters (`colorDistance > 36`) become `--accent` and `--secondary`.

### 3. Shade Derivation & Color Mixing (`deriveShadesFromPrimary`)
- Whenever `--primary` is extracted or edited via the swatch color picker, `mixRgb` blends it linearly in RGB space:
  - `--primary-light`: 82% toward `#ffffff` (used for soft borders, badges, and hero gradients).
  - `--primary-dark`: 24% toward `#0f172a` (used for hover states and high-contrast badge text).

### 4. Hue Rotation & Color Harmony Modes (`shiftColor` & `applyHarmonyMode`)
- To generate **Analogous**, **Complementary**, and **Triadic** variations from the same logo:
  1. `shiftColor(rgb, degrees)` converts RGB to **HSL** (Hue, Saturation, Lightness), shifts the Hue angle `h` by `degrees / 360` (wrapping modulo `1`), and converts back to RGB.
  2. `applyHarmonyMode(basePalette, mode)` applies:
     - **Extracted**: Uses the original clusters from the logo.
     - **Analogous**: Shifts primary by `+30°` (`accent`) and `-30°` (`secondary`).
     - **Complementary**: Shifts primary by `+180°` (`accent`) and `+150°` (`secondary`).
     - **Triadic**: Shifts primary by `+120°` (`accent`) and `-120°` (`secondary`).

### 5. WCAG 2.1 Contrast & Automatic `--on-primary` (`getRelativeLuminance` & `getOnPrimaryColor`)
- To guarantee readable text on `--primary` buttons and badges:
  1. Each RGB channel is linearized using the sRGB gamma formula (`s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055)^2.4`).
  2. Relative luminance is computed as: `L = 0.2126 * R + 0.7152 * G + 0.0722 * B`.
  3. Contrast ratios against crisp white (`#ffffff`, `L = 1.0`) and dark slate (`#0f172a`) are compared via `(L_lighter + 0.05) / (L_darker + 0.05)`, and the higher-contrast color is assigned to `--on-primary`.

### 6. Real-Time CSS Custom Properties & Smooth Transitions
- In `App.jsx`, all 6 tokens (`--primary`, `--primary-light`, `--primary-dark`, `--accent`, `--secondary`, `--on-primary`) are bound to the root `<div>` via inline `style={cssVars}`.
- Components reference these variables directly in Tailwind classes (e.g., `bg-[var(--primary)]`, `text-[var(--on-primary)]`, `border-[var(--primary-light)]`) with `transition-colors duration-500` so switching logos, harmony modes, or color pickers animates smoothly.
- The Hero section uses CSS `color-mix(in srgb, var(--primary-light) 35%, white)` (or `var(--primary)` in Dark preview mode) for a subtle, adaptive background tint.

---

## Learning Resources (Where to Study These Concepts)

If you want to master the techniques used in ChromaSync, start with these resources:

1. **HTML5 Canvas & Pixel Manipulation**
   - [MDN: Pixel manipulation with canvas (`getImageData`)](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Pixel_manipulation_with_canvas) — explains `ImageData`, RGBA arrays, and offscreen canvas rendering.

2. **CSS Custom Properties, `color-mix()`, & Dynamic Theming**
   - [MDN: Using CSS custom properties (variables)](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascading_variables/Using_CSS_custom_properties)
   - [MDN: `color-mix()`](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/color-mix)
   - [Tailwind CSS Docs: Theme Variables & Arbitrary Values](https://tailwindcss.com/docs/adding-custom-styles#using-arbitrary-values)

3. **WCAG Contrast & Accessibility Math**
   - [W3C WCAG 2.1: Relative Luminance & Contrast Ratio](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html) — official formulas used in `getRelativeLuminance` and `getOnPrimaryColor`.
   - [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) — great for testing AA/AAA contrast pairs interactively.

4. **Color Theory & RGB ↔ HSL Conversions**
   - [MDN: `<color>` & HSL Color Model](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/hsl) — understand how hue angles (`0°–360°`) power Analogous (`±30°`), Complementary (`180°`), and Triadic (`±120°`) color harmonies.

5. **Color Quantization & K-Means Clustering**
   - [Stanford CS221 / Machine Learning: K-Means Clustering](https://stanford.edu/~cpiech/cs221/handouts/kmeans.html) — clear visual intuition for centroid initialization, assignment, and update steps.
