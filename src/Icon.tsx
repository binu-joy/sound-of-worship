import type { CSSProperties } from 'react';
type IconName = 'music' | 'cross' | 'community' | 'document' | 'presentation' | 'clock' | 'sparkle' | 'menu' | 'close' | 'external';
const paths: Record<IconName, React.ReactNode> = {
  music: <><path d="M9 18V5l12-2v13M9 9l12-2"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="18" cy="16" rx="3" ry="2"/></>,
  cross: <path d="M10 3h4v5h5v4h-5v9h-4v-9H5V8h5z"/>,
  community: <><circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4v3"/></>,
  document: <><path d="M14 2H5v20h14V7zM14 2v5h5M8 12h8M8 16h8"/></>,
  presentation: <><path d="M3 3h18v13H3zM12 16v5M7 21l5-5 5 5M7 8h10M7 11h6"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></>,
  sparkle: <path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/>,
  menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  external: <><path d="M14 3h7v7M21 3l-9 9M10 3H3v18h18v-7"/></>,
};
export function Icon({ name, className = '', style }: { name: IconName; className?: string; style?: CSSProperties }) {
  return <svg className={`icon ${className}`} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{paths[name]}</svg>;
}
