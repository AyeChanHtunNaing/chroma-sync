import { Copy, Check, Palette, Code2, RotateCcw } from 'lucide-react';

const HARMONY_MODES = [
  { id: 'extracted', label: 'Extracted' },
  { id: 'analogous', label: 'Analogous' },
  { id: 'complementary', label: 'Complementary' },
  { id: 'triadic', label: 'Triadic' },
];

export default function ColorSwatches({
  palette,
  harmonyMode,
  isCustomModified,
  copiedKey,
  onSelectHarmony,
  onColorChange,
  onResetColors,
  onCopyHex,
  onCopyCss,
}) {
  const swatches = [
    { key: 'primary', label: 'Primary', hex: palette.primary, editable: true },
    { key: 'primaryLight', label: 'Primary Light', hex: palette.primaryLight, editable: true },
    { key: 'primaryDark', label: 'Primary Dark', hex: palette.primaryDark, editable: true },
    { key: 'accent', label: 'Accent', hex: palette.accent, editable: true },
    { key: 'secondary', label: 'Secondary', hex: palette.secondary, editable: true },
    { key: 'onPrimary', label: 'On Primary', hex: palette.onPrimary, editable: false },
  ];

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:px-6 sm:py-5">
      {/* Top row: Title, Harmony Modes, Copy CSS */}
      <div className="mb-3.5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-500 uppercase">
          <Palette className="h-4 w-4 text-[var(--primary)] transition-colors duration-500" />
          <span>Extracted Palette</span>
          <span className="font-normal normal-case text-slate-400">
            (click dot to edit · click HEX to copy)
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Harmony Mode Pills */}
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            {HARMONY_MODES.map((mode) => {
              const active = harmonyMode === mode.id && !isCustomModified;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => onSelectHarmony(mode.id)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-all ${
                    active
                      ? 'bg-white text-slate-900 shadow-2xs ring-1 ring-slate-200/80'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>

          {isCustomModified && (
            <button
              type="button"
              onClick={onResetColors}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
              title="Reset to extracted logo colors"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}

          <button
            type="button"
            onClick={onCopyCss}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-700 transition-colors hover:border-[var(--primary)] hover:text-slate-900"
          >
            {copiedKey === 'css-vars' ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" />
            ) : (
              <Code2 className="h-3.5 w-3.5 text-[var(--primary)] transition-colors duration-500" />
            )}
            <span>{copiedKey === 'css-vars' ? 'CSS Copied' : 'Copy CSS'}</span>
          </button>
        </div>
      </div>

      {/* Swatch Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {swatches.map((swatch) => {
          const isCopied = copiedKey === swatch.key;
          return (
            <div
              key={swatch.key}
              className="group flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50/70 py-1 pr-3 pl-1.5 text-xs transition-all duration-300 hover:border-[var(--primary)] hover:bg-white hover:shadow-xs"
            >
              {swatch.editable ? (
                <label
                  className="relative flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-slate-900/10 shadow-inner transition-transform hover:scale-110"
                  style={{ backgroundColor: swatch.hex }}
                  title={`Customize ${swatch.label}`}
                >
                  <input
                    type="color"
                    value={swatch.hex}
                    onChange={(e) => onColorChange(swatch.key, e.target.value)}
                    aria-label={`Pick ${swatch.label} color`}
                    className="sr-only"
                  />
                </label>
              ) : (
                <span
                  className="h-5 w-5 rounded-full border border-slate-900/10 shadow-inner transition-colors duration-500"
                  style={{ backgroundColor: swatch.hex }}
                  title="Auto-calculated for WCAG contrast"
                />
              )}

              <button
                type="button"
                onClick={() => onCopyHex(swatch.key, swatch.hex)}
                title={`Copy ${swatch.label}: ${swatch.hex}`}
                className="flex items-center gap-1.5"
              >
                <span className="font-medium text-slate-600">{swatch.label}</span>
                <code className="font-mono text-[11px] font-semibold text-slate-900 uppercase">
                  {swatch.hex}
                </code>
                {isCopied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                ) : (
                  <Copy className="h-3 w-3 text-slate-400 transition-colors group-hover:text-slate-700" />
                )}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
