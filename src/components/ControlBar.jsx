import { useRef, useState } from 'react';
import { Upload, Sparkles, Image as ImageIcon } from 'lucide-react';
import { SAMPLE_LOGOS } from '../data/sampleLogos';

export default function ControlBar({
  selectedSampleId,
  activeLogoSrc,
  brandName,
  isExtracting,
  error,
  onSelectSample,
  onUploadFile,
}) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = (files) => {
    const file = files?.[0];
    if (!file) return;
    onUploadFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Upload Dropzone */}
        <div className="flex-1">
          <div
            role="button"
            tabIndex={0}
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`group flex cursor-pointer items-center gap-4 rounded-xl border-2 border-dashed p-4 transition-all duration-300 ${
              isDragging
                ? 'border-[var(--primary)] bg-[var(--primary-light)]/35'
                : 'border-slate-200 bg-slate-50/70 hover:border-[var(--primary)] hover:bg-slate-50'
            }`}
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-xs transition-transform duration-300 group-hover:scale-105">
              {activeLogoSrc ? (
                <img
                  src={activeLogoSrc}
                  alt={brandName}
                  className="h-full w-full object-contain"
                />
              ) : (
                <ImageIcon className="h-5 w-5 text-slate-400" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <Upload className="h-4 w-4 text-[var(--primary)] transition-colors duration-500" />
                <span className="text-sm font-semibold text-slate-800">
                  {isExtracting ? 'Extracting brand colors...' : 'Upload your brand logo'}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-500">
                Drag & drop or click to browse · PNG, JPG, or SVG
              </p>
            </div>

            <span className="hidden rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-xs ring-1 ring-slate-200 transition-colors group-hover:text-slate-900 sm:inline-flex">
              Choose file
            </span>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/jpg,image/svg+xml,.png,.jpg,.jpeg,.svg"
              className="hidden"
              onChange={(e) => {
                handleFiles(e.target.files);
                e.target.value = '';
              }}
            />
          </div>

          {error && (
            <p className="mt-2 text-xs font-medium text-rose-600">{error}</p>
          )}
        </div>

        {/* Sample Logos */}
        <div className="lg:w-auto">
          <div className="mb-2.5 flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <Sparkles className="h-3.5 w-3.5 text-[var(--primary)] transition-colors duration-500" />
            <span>Or try a sample brand</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {SAMPLE_LOGOS.map((sample) => {
              const isSelected = selectedSampleId === sample.id;
              return (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => onSelectSample(sample)}
                  className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-all duration-300 ${
                    isSelected
                      ? 'border-[var(--primary)] bg-[var(--primary-light)]/30 shadow-xs ring-1 ring-[var(--primary)]/30'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <img
                    src={sample.src}
                    alt={sample.name}
                    className="h-7 w-7 shrink-0 rounded-lg object-contain"
                  />
                  <span className="truncate text-xs font-medium text-slate-700">
                    {sample.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
