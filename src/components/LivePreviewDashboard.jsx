import { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Layers,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  TrendingUp,
  Zap,
} from 'lucide-react';

export default function LivePreviewDashboard({ logoSrc, brandName }) {
  const [isDarkPreview, setIsDarkPreview] = useState(false);

  const features = [
    {
      title: 'Instant Brand Sync',
      description:
        'Automatically propagates your logo palette across buttons, badges, borders, and charts.',
      icon: Zap,
      badgeBg: 'var(--primary-light)',
      iconColor: 'var(--primary-dark)',
    },
    {
      title: 'WCAG Contrast Safe',
      description:
        'Relative luminance checks ensure foreground text stays crisp and accessible on every surface.',
      icon: ShieldCheck,
      badgeBg: 'var(--accent)',
      iconColor: '#ffffff',
    },
    {
      title: 'Design Token Ready',
      description:
        'CSS custom properties update seamlessly with smooth transitions and zero layout shift.',
      icon: Layers,
      badgeBg: 'var(--secondary)',
      iconColor: '#ffffff',
    },
  ];

  const metrics = [
    { label: 'Conversion Lift', value: '84%', width: '84%', color: 'var(--primary)' },
    { label: 'Brand Consistency', value: '96%', width: '96%', color: 'var(--accent)' },
    { label: 'Accessibility Score', value: '100%', width: '100%', color: 'var(--secondary)' },
  ];

  return (
    <section
      className={`overflow-hidden rounded-2xl border shadow-sm transition-colors duration-500 ${
        isDarkPreview
          ? 'border-slate-800 bg-slate-950 text-slate-100'
          : 'border-slate-200/90 bg-white text-slate-900'
      }`}
    >
      {/* Preview Browser Chrome */}
      <div
        className={`flex items-center justify-between border-b px-4 py-2.5 transition-colors duration-500 ${
          isDarkPreview
            ? 'border-slate-800 bg-slate-900/90'
            : 'border-slate-100 bg-slate-50/80'
        }`}
      >
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-400/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-400/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-400/60" />
        </div>
        <div
          className={`rounded-md px-3 py-1 text-[11px] font-medium ring-1 transition-colors duration-500 ${
            isDarkPreview
              ? 'bg-slate-800 text-slate-300 ring-slate-700'
              : 'bg-white text-slate-400 ring-slate-200/80'
          }`}
        >
          app.{brandName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'brand'}.io
        </div>
        <button
          type="button"
          onClick={() => setIsDarkPreview((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-medium ring-1 transition-colors ${
            isDarkPreview
              ? 'bg-slate-800 text-slate-200 ring-slate-700 hover:bg-slate-700'
              : 'bg-white text-slate-600 ring-slate-200 hover:bg-slate-100'
          }`}
          title="Toggle preview surface theme"
        >
          {isDarkPreview ? (
            <>
              <Sun className="h-3.5 w-3.5 text-amber-400" />
              <span>Light</span>
            </>
          ) : (
            <>
              <Moon className="h-3.5 w-3.5 text-slate-500" />
              <span>Dark</span>
            </>
          )}
        </button>
      </div>

      {/* Mini SaaS Navbar */}
      <nav
        className={`flex items-center justify-between border-b px-6 py-4 transition-colors duration-500 ${
          isDarkPreview ? 'border-slate-800' : 'border-slate-100'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <div
            className={`flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border p-1 shadow-xs ${
              isDarkPreview ? 'border-slate-700 bg-slate-900' : 'border-slate-200/80 bg-white'
            }`}
          >
            <img src={logoSrc} alt={brandName} className="h-full w-full object-contain" />
          </div>
          <span
            className={`text-base font-bold tracking-tight ${
              isDarkPreview ? 'text-white' : 'text-slate-900'
            }`}
          >
            {brandName}
          </span>
        </div>

        <div
          className={`hidden items-center gap-6 text-sm font-medium md:flex ${
            isDarkPreview ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          <span className={isDarkPreview ? 'text-white' : 'text-slate-900'}>Product</span>
          <span>Analytics</span>
          <span>Pricing</span>
          <span>Docs</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className={`hidden text-sm font-medium sm:inline-flex ${
              isDarkPreview
                ? 'text-slate-300 hover:text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Sign in
          </button>
          <button
            type="button"
            className="rounded-xl bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-[var(--on-primary)] shadow-xs transition-colors duration-500 hover:bg-[var(--primary-dark)] hover:text-white"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div
        className="relative px-6 py-12 text-center transition-colors duration-500 sm:px-10 sm:py-14"
        style={{
          background: isDarkPreview
            ? 'linear-gradient(180deg, color-mix(in srgb, var(--primary) 16%, #020617) 0%, #020617 100%)'
            : 'linear-gradient(180deg, color-mix(in srgb, var(--primary-light) 35%, white) 0%, #ffffff 100%)',
        }}
      >
        <div className="mx-auto max-w-2xl">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold shadow-2xs transition-colors duration-500 ${
              isDarkPreview
                ? 'border-[var(--primary)]/40 bg-slate-900/90 text-[var(--primary-light)]'
                : 'border-[var(--primary-light)] bg-white/90 text-[var(--primary-dark)]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-[var(--primary)] transition-colors duration-500" />
            Adaptive Workspace for {brandName}
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Ship customer experiences that{' '}
            <span className="text-[var(--primary)] transition-colors duration-500">
              feel unmistakably yours
            </span>
          </h2>

          <p
            className={`mt-3 text-sm leading-relaxed sm:text-base ${
              isDarkPreview ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            Every button, highlight, and metric card adapts in real time to your brand
            identity—giving your team a cohesive, production-ready SaaS interface in seconds.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-[var(--on-primary)] shadow-sm transition-colors duration-500 hover:bg-[var(--primary-dark)] hover:text-white"
            >
              Launch Workspace
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              className={`inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-semibold transition-colors duration-500 ${
                isDarkPreview
                  ? 'border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800'
                  : 'border-[var(--primary-light)] bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              View Live Demo
            </button>
          </div>
        </div>
      </div>

      {/* 3 Feature Cards */}
      <div className="px-6 pb-8 sm:px-10">
        <div className="grid gap-4 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`rounded-2xl border p-5 transition-all duration-500 hover:border-[var(--primary)]/50 hover:shadow-sm ${
                  isDarkPreview
                    ? 'border-slate-800 bg-slate-900/70'
                    : 'border-slate-200/80 bg-white'
                }`}
              >
                <div
                  className="mb-3.5 inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-500"
                  style={{
                    backgroundColor: feature.badgeBg,
                    color: feature.iconColor,
                  }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-semibold">{feature.title}</h3>
                <p
                  className={`mt-1.5 text-xs leading-relaxed ${
                    isDarkPreview ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Highlighted Pricing Card + Analytics Progress Card */}
        <div className="mt-6 grid gap-5 lg:grid-cols-5">
          {/* Highlighted Pricing Card */}
          <div
            className={`relative flex flex-col justify-between rounded-2xl border-2 border-[var(--primary)] p-6 shadow-sm transition-colors duration-500 lg:col-span-2 ${
              isDarkPreview ? 'bg-slate-900' : 'bg-white'
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-semibold tracking-wide uppercase transition-colors duration-500 ${
                    isDarkPreview ? 'text-[var(--primary-light)]' : 'text-[var(--primary-dark)]'
                  }`}
                >
                  Growth Plan
                </span>
                <span className="rounded-full bg-[var(--primary)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--on-primary)] transition-colors duration-500">
                  Most Popular
                </span>
              </div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-3xl font-bold">$49</span>
                <span
                  className={`text-xs ${isDarkPreview ? 'text-slate-400' : 'text-slate-500'}`}
                >
                  / month
                </span>
              </div>
              <p
                className={`mt-1.5 text-xs ${
                  isDarkPreview ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                Everything you need to scale {brandName} across your organization.
              </p>

              <ul
                className={`mt-4 space-y-2 text-xs ${
                  isDarkPreview ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {[
                  'Unlimited dynamic brand themes',
                  'Real-time WCAG contrast verification',
                  'Custom domain & design token export',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--primary)] transition-colors duration-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              className="mt-6 w-full rounded-xl bg-[var(--primary)] py-2.5 text-sm font-semibold text-[var(--on-primary)] transition-colors duration-500 hover:bg-[var(--primary-dark)] hover:text-white"
            >
              Upgrade to Growth
            </button>
          </div>

          {/* Sample Analytics Progress Card */}
          <div
            className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors duration-500 lg:col-span-3 ${
              isDarkPreview
                ? 'border-slate-800 bg-slate-900/60'
                : 'border-slate-200/80 bg-slate-50/50'
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--primary-light)] text-[var(--primary-dark)] transition-colors duration-500">
                    <BarChart3 className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">Theme Performance & Adoption</h3>
                    <p
                      className={`text-xs ${
                        isDarkPreview ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      Last 30 days across active workspaces
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--primary-light)]/80 px-2.5 py-1 text-xs font-semibold text-[var(--primary-dark)] transition-colors duration-500">
                  <TrendingUp className="h-3.5 w-3.5" />
                  +24.8%
                </span>
              </div>

              <div className="mt-6 space-y-4">
                {metrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span
                        className={`font-medium ${
                          isDarkPreview ? 'text-slate-300' : 'text-slate-700'
                        }`}
                      >
                        {metric.label}
                      </span>
                      <span className="font-semibold">{metric.value}</span>
                    </div>
                    <div
                      className={`h-2.5 w-full overflow-hidden rounded-full ${
                        isDarkPreview ? 'bg-slate-800' : 'bg-slate-200/80'
                      }`}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: metric.width,
                          backgroundColor: metric.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className={`mt-6 flex items-center justify-between rounded-xl border px-4 py-3 text-xs transition-colors duration-500 ${
                isDarkPreview
                  ? 'border-slate-800 bg-slate-950/70'
                  : 'border-[var(--primary-light)] bg-white'
              }`}
            >
              <span className={isDarkPreview ? 'text-slate-400' : 'text-slate-600'}>
                Active primary contrast mode:{' '}
                <strong className={isDarkPreview ? 'text-white' : 'text-slate-900'}>
                  {brandName} Adaptive
                </strong>
              </span>
              <span className="rounded-md bg-[var(--primary)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--on-primary)] transition-colors duration-500">
                WCAG AA+
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
