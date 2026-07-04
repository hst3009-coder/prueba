@import "tailwindcss";
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap');

@theme {
  --color-bg: #0a0e27;
  --color-surface: #1a1f3a;
  --color-surface-2: #222848;
  --color-surface-hover: #262c50;
  --color-border: #2c3260;
  --color-border-soft: #20254a;

  --color-text-primary: #ffffff;
  --color-text-secondary: #b0b9c6;
  --color-text-muted: #6b7490;

  --color-positive: #1abc9c;
  --color-negative: #e63946;
  --color-accent: #00b4d8;
  --color-warning: #f4a340;

  --font-display: 'Sora', system-ui, sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;

  --radius: 0.5rem;
}

html, body, #root {
  height: 100%;
}

body {
  background-color: var(--color-bg);
  color: var(--color-text-primary);
  font-family: var(--font-body);
  -webkit-font-smoothing: antialiased;
}

.font-display {
  font-family: var(--font-display);
}

.font-mono {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
}

::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: var(--color-border);
  border-radius: 999px;
}
::-webkit-scrollbar-thumb:hover {
  background: var(--color-surface-hover);
}

@keyframes sync-pulse {
  0% { box-shadow: 0 0 0 0 currentColor; opacity: 1; }
  70% { box-shadow: 0 0 0 6px transparent; opacity: 0.4; }
  100% { box-shadow: 0 0 0 0 transparent; opacity: 1; }
}
.sync-dot {
  animation: sync-pulse 2.4s ease-out infinite;
}

@keyframes fade-in {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fade-in 0.35s ease-out both;
}

@media (prefers-reduced-motion: reduce) {
  .sync-dot, .animate-fade-in {
    animation: none !important;
  }
}
