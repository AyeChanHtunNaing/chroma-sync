import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Palette } from 'lucide-react';
import ControlBar from './components/ControlBar';
import ColorSwatches from './components/ColorSwatches';
import LivePreviewDashboard from './components/LivePreviewDashboard';
import { SAMPLE_LOGOS } from './data/sampleLogos';
import {
  applyHarmonyMode,
  deriveShadesFromPrimary,
  extractColorsFromFile,
  extractColorsFromSource,
} from './utils/colorExtraction';

const INITIAL_PALETTE = {
  primary: '#f97316',
  primaryLight: '#fed7aa',
  primaryDark: '#c2410c',
  accent: '#fbbf24',
  secondary: '#ea580c',
  onPrimary: '#ffffff',
};

const ACCEPTED_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/svg+xml',
]);

export default function App() {
  const defaultSample = SAMPLE_LOGOS[0];

  const [selectedSampleId, setSelectedSampleId] = useState(defaultSample.id);
  const [activeLogoSrc, setActiveLogoSrc] = useState(defaultSample.src);
  const [brandName, setBrandName] = useState(defaultSample.brandName);
  const [basePalette, setBasePalette] = useState(INITIAL_PALETTE);
  const [palette, setPalette] = useState(INITIAL_PALETTE);
  const [harmonyMode, setHarmonyMode] = useState('extracted');
  const [isCustomModified, setIsCustomModified] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [error, setError] = useState('');
  const [copiedKey, setCopiedKey] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  const toastTimerRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    extractColorsFromSource(defaultSample.src)
      .then((extracted) => {
        if (!cancelled) {
          setBasePalette(extracted);
          setPalette(extracted);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [defaultSample.src]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (key, message) => {
    setCopiedKey(key);
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setCopiedKey('');
      setToastMessage('');
    }, 2200);
  };

  const applyExtractedPalette = (extracted) => {
    setBasePalette(extracted);
    setIsCustomModified(false);
    setPalette(applyHarmonyMode(extracted, harmonyMode));
  };

  const handleSelectSample = async (sample) => {
    setError('');
    setSelectedSampleId(sample.id);
    setActiveLogoSrc(sample.src);
    setBrandName(sample.brandName);
    setIsExtracting(true);

    try {
      const extracted = await extractColorsFromSource(sample.src);
      applyExtractedPalette(extracted);
    } catch {
      setError('Unable to extract colors from this sample logo.');
    } finally {
      setIsExtracting(false);
    }
  };

  const handleUploadFile = async (file) => {
    const ext = file.name.split('.').pop()?.toLowerCase();
    const isValidType =
      ACCEPTED_TYPES.has(file.type) ||
      ['png', 'jpg', 'jpeg', 'svg'].includes(ext || '');

    if (!isValidType) {
      setError('Please upload a PNG, JPG, or SVG file.');
      return;
    }

    setError('');
    setIsExtracting(true);
    setSelectedSampleId(null);

    try {
      const { dataUrl, palette: extracted } = await extractColorsFromFile(file);
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');
      setActiveLogoSrc(dataUrl);
      setBrandName(cleanName || 'Custom Brand');
      applyExtractedPalette(extracted);
    } catch {
      setError('Could not process that image. Please try another PNG, JPG, or SVG.');
    } finally {
      setIsExtracting(false);
    }
  };

  const handleSelectHarmony = (mode) => {
    setHarmonyMode(mode);
    setIsCustomModified(false);
    setPalette(applyHarmonyMode(basePalette, mode));
  };

  const handleColorChange = (key, newHex) => {
    setIsCustomModified(true);
    if (key === 'primary') {
      const derived = deriveShadesFromPrimary(newHex);
      setPalette((prev) => ({ ...prev, ...derived }));
    } else {
      setPalette((prev) => ({ ...prev, [key]: newHex }));
    }
  };

  const handleResetColors = () => {
    setHarmonyMode('extracted');
    setIsCustomModified(false);
    setPalette(basePalette);
  };

  const handleCopyHex = async (key, hex) => {
    try {
      await navigator.clipboard.writeText(hex.toUpperCase());
      showToast(key, `Copied ${hex.toUpperCase()} to clipboard!`);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  const handleCopyCss = async () => {
    const cssBlock = `:root {\n  --primary: ${palette.primary};\n  --primary-light: ${palette.primaryLight};\n  --primary-dark: ${palette.primaryDark};\n  --accent: ${palette.accent};\n  --secondary: ${palette.secondary};\n  --on-primary: ${palette.onPrimary};\n}`;
    try {
      await navigator.clipboard.writeText(cssBlock);
      showToast('css-vars', 'Copied CSS variables to clipboard!');
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  const cssVars = {
    '--primary': palette.primary,
    '--primary-light': palette.primaryLight,
    '--primary-dark': palette.primaryDark,
    '--accent': palette.accent,
    '--secondary': palette.secondary,
    '--on-primary': palette.onPrimary,
  };

  return (
    <div
      style={cssVars}
      className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-500"
    >
      <div className="mx-auto max-w-6xl space-y-5 px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary)] text-[var(--on-primary)] shadow-sm transition-colors duration-500">
              <Palette className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                ChromaSync
              </h1>
              <p className="text-xs text-slate-500 sm:text-sm">
                Upload any brand logo to dynamically theme a live SaaS interface
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-2xs sm:self-auto">
            <span
              className="h-2.5 w-2.5 rounded-full transition-colors duration-500"
              style={{ backgroundColor: palette.primary }}
            />
            <span>Active Theme:</span>
            <span className="font-semibold text-slate-900">{brandName}</span>
          </div>
        </header>

        {/* Controls & Sample Logos */}
        <ControlBar
          selectedSampleId={selectedSampleId}
          activeLogoSrc={activeLogoSrc}
          brandName={brandName}
          isExtracting={isExtracting}
          error={error}
          onSelectSample={handleSelectSample}
          onUploadFile={handleUploadFile}
        />

        {/* Extracted Color Swatches & Harmony Controls */}
        <ColorSwatches
          palette={palette}
          harmonyMode={harmonyMode}
          isCustomModified={isCustomModified}
          copiedKey={copiedKey}
          onSelectHarmony={handleSelectHarmony}
          onColorChange={handleColorChange}
          onResetColors={handleResetColors}
          onCopyHex={handleCopyHex}
          onCopyCss={handleCopyCss}
        />

        {/* Live SaaS Dashboard Preview */}
        <LivePreviewDashboard logoSrc={activeLogoSrc} brandName={brandName} />
      </div>

      {/* Subtle Copied Toast */}
      {toastMessage && (
        <div className="fixed right-6 bottom-6 z-50 flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-xs font-medium text-white shadow-lg">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
