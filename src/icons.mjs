const icons = {
  file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8m-8 4h6"/>',
  mail:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 8 6a1.7 1.7 0 0 0 2 0l8-6"/>',
  chevron:'<path d="m6 9 6 6 6-6"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  chart:'<path d="M4 3v16a1 1 0 0 0 1 1h16M9 15V9m5 6V5m5 10v-4" stroke-width="2.3"/>',
  layers:'<path d="M2 7l10-5 10 5-10 5L2 7ZM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  shield:'<path d="M12 2c2 1.6 5 3 8 3.5V12c0 4.6-3.2 8-8 10-4.8-2-8-5.4-8-10V5.5C7 5 10 3.6 12 2Z"/><path d="m8.5 12 2.3 2.3 4.6-4.6"/>',
  chip:'<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 5V2m6 3V2m0 20v-3m-6 3v-3M5 9H2m3 6H2m20 0h-3m3-6h-3M9 9h6v6H9z"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
  list:'<path d="M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1"/>',
  case:'<rect x="2" y="6.5" width="20" height="14" rx="2.5"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M2 11.5q10 4 20 0M12 13v2"/>',
  school:'<path d="M2 9 12 4 22 9 12 14 2 9ZM6 11v6q6 5 12 0v-6M22 9v7"/>',
  award:'<circle cx="12" cy="9" r="7"/><path d="M8 15 6 22l6-3 6 3-2-7M9 9l2 2 4-4"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/>',
  link:'<path d="M10 14a5 5 0 0 0 7.4.3l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7M14 10a5 5 0 0 0-7.4-.3l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"/>',
  check:'<path d="m4 13 5 5L20 6"/>',
  download:'<path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4M12 3v12m-5-5 5 5 5-5"/>',
  github:'<path stroke="none" fill="currentColor" d="M12 .5C5.5.5.3 5.8.3 12.3c0 5.2 3.3 9.6 8 11.2.58.11.79-.25.79-.56v-2.19c-3.26.72-3.95-1.39-3.95-1.39-.53-1.37-1.31-1.73-1.31-1.73-1.07-.73.08-.72.08-.72 1.18.09 1.81 1.22 1.81 1.22 1.04 1.8 2.74 1.28 3.41.98.11-.77.41-1.28.74-1.58-2.6-.3-5.34-1.32-5.34-5.85 0-1.29.45-2.35 1.21-3.17-.12-.3-.53-1.5.11-3.13 0 0 .99-.31 3.22 1.21a11 11 0 0 1 5.87 0c2.24-1.52 3.21-1.21 3.21-1.21.65 1.63.24 2.83.12 3.13.75.82 1.2 1.88 1.2 3.17 0 4.55-2.74 5.55-5.36 5.84.43.37.8 1.09.8 2.2v3.22c0 .31.22.68.81.56a11.79 11.79 0 0 0 7.98-11.2C23.7 5.8 18.5.5 12 .5Z"/>',
  linkedin:'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zm1.4 8.2h3.3v10.4H4.4zM6 4a1.92 1.92 0 1 0 0 3.84A1.92 1.92 0 0 0 6 4zm4 5.2h3.1v1.44h.04a3.46 3.46 0 0 1 3.12-1.7c3.32 0 3.94 2.17 3.94 5v5.66h-3.3v-5.05c0-1.2-.02-2.77-1.7-2.77-1.7 0-1.95 1.32-1.95 2.68v5.14H10z"/>'
};
export const icon = name => `<svg class="icon icon-${name}" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
