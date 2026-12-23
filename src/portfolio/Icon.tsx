import type { SVGProps } from 'react';

const paths: Record<string, React.ReactNode> = {
  arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
  down: <><path d="M12 4v15"/><path d="m6 13 6 6 6-6"/></>,
  diagonal: <><path d="M6 18 18 6"/><path d="M8 6h10v10"/></>,
  code: <><path d="m8 6-6 6 6 6"/><path d="m16 6 6 6-6 6"/><path d="m14 3-4 18"/></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
  orbit: <><circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-35 12 12)"/><path d="M5 5h.01M19 19h.01"/></>,
  book: <><path d="M12 6c-3-2-6-2-9-1v13c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Z"/><path d="M12 6v13"/></>,
  award: <><circle cx="12" cy="8" r="5"/><path d="m8 12-2 9 6-3 6 3-2-9"/></>,
  people: <><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v1"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
  github: <><path d="M9 19c-4 1-4-2-6-2m12 5v-4c0-1-.3-2-1-2 3-.3 6-1.5 6-6 0-1.4-.5-2.5-1.4-3.5.2-1 .1-2.2-.4-3.1 0 0-1.2-.4-3.8 1.4a13 13 0 0 0-6.8 0C5 3 3.8 3.4 3.8 3.4c-.5.9-.6 2.1-.4 3.1A5 5 0 0 0 2 10c0 4.5 3 5.7 6 6-.7.5-1 1.3-1 2v4" transform="translate(1 0) scale(.92 1)"/></>,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7M8 7h.01M12 17v-7m0 3a3 3 0 0 1 6 0v4"/></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
  close: <><path d="m6 6 12 12M18 6 6 18"/></>,
  copy: <><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2"/></>,
  check: <path d="m4 12 5 5L20 6"/>,
};

export function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: keyof typeof paths }) {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}

export function BrandMark({ size = 32 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <circle cx="18" cy="18" r="16" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2"/>
    <ellipse cx="18" cy="18" rx="13.5" ry="5" transform="rotate(-24 18 18)" stroke="#d9d8dc" strokeWidth="1.4"/>
    <circle cx="18" cy="18" r="6.5" fill="#171715" stroke="#f3f2ec" strokeWidth="1.35"/>
    <circle cx="29.5" cy="12.5" r="2" fill="#d9d8dc"/>
  </svg>;
}
