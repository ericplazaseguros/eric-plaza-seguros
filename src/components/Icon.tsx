import type { SVGProps } from 'react';

const STROKE: Record<string, string> = {
  car: 'M5 16h14M3 13.5l2-5A2 2 0 0 1 6.9 7h10.2a2 2 0 0 1 1.9 1.5l2 5V17a1 1 0 0 1-1 1h-1.5M3 13.5V17a1 1 0 0 0 1 1h1.5M3 13.5h18M7.5 18.5a1.5 1.5 0 1 0 0-.01M16.5 18.5a1.5 1.5 0 1 0 0-.01',
  moto: 'M2.5 16a3 3 0 1 0 6 0 3 3 0 1 0-6 0M15.5 16a3 3 0 1 0 6 0 3 3 0 1 0-6 0M8.5 16h4l3-6h-4M15 6h2l1.5 10M5.5 16l3-5h4',
  truck: 'M2 6h11v10H2zM13 9h4l4 4v3h-8zM4.2 17.5a1.8 1.8 0 1 0 3.6 0 1.8 1.8 0 1 0-3.6 0M15.2 17.5a1.8 1.8 0 1 0 3.6 0 1.8 1.8 0 1 0-3.6 0',
  home: 'M3 11 12 4l9 7M5 9.5V20h5v-6h4v6h5V9.5',
  shop: 'M4 9h16l-1-4H5zM4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 9M5 11.5V20h14v-8.5M10 20v-5h4v5',
  heart: 'M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10ZM12 10.5v4M10 12.5h4',
  piggy: 'M19 10.5c.9.2 2 .9 2 2.5M5 12.5A6 6 0 0 1 11 7h3a6 6 0 0 1 5 2.7V15l-2 1v3h-3v-2h-3v2H8v-3a5.5 5.5 0 0 1-3-4.5ZM9 7.5 8 4.5l3.5 2.3M15 11h.01',
  med: 'M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6zM12 8.5v6M9 11.5h6',
  helmet: 'M3 17h18M4.5 17a7.5 7.5 0 0 1 15 0M10 9.8V6h4v3.8M12 6V4.5',
  plane: 'M10.5 13.5 3 11l1.5-1.5 8 .5 4.5-4.5c1-1 2.5-1.5 3-1s0 2-1 3L14.5 12l.5 8-1.5 1.5-2.5-7.5-3.5 3.5.5 2.5-1.5 1.5-1.5-3.5-3.5-1.5 1.5-1.5 2.5.5z',
  laptop: 'M5 5.5h14v10H5zM2.5 19h19l-2.5-3.5H5z',
  tablet: 'M6.5 3h11a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM11 18h2',
  bike: 'M2.5 16a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0M14.5 16a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0M6 16l3.5-7h6L18 16M9.5 9 12 16H6M13.5 6h3M15.5 9 14.5 6',
  scooter: 'M4 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0M16 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0M8 18h8M18 18 15 5h-3M12.5 5H17',
  lock: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 14.5v2.5',
  check: 'M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6zM8.5 12l2.5 2.5 4.5-5',
  scale: 'M12 4v16M7 20h10M5 7h14M5 7l-2.5 6a2.5 2.5 0 0 0 5 0zM19 7l-2.5 6a2.5 2.5 0 0 0 5 0z',
  person: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 8 0 0 1 16 0',
  pin: 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  doc: 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6',
  back: 'M15 5l-7 7 7 7',
  next: 'M9 5l7 7-7 7',
  edit: 'M4 20h4L19 9l-4-4L4 16zM14 6l4 4',
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  chevron: 'M6 9l6 6 6-6',
  tick: 'M5 12.5l4.5 4.5L19 7.5',
  info: 'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M12 11v5.5M12 7.5v.5',
};

const WA = 'M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s1 2.5 1.1 2.7c.1.2 1.9 2.9 4.6 4 1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.3Z';

export type IconName = keyof typeof STROKE | 'wa';

export function Icon({ name, size = 22, ...rest }: { name: IconName; size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...rest}>
      {name === 'wa'
        ? <path fill="currentColor" d={WA} />
        : <path fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" d={STROKE[name]} />}
    </svg>
  );
}

/** The brand shield with the "P". */
export function Logo({ size = 40, title }: { size?: number; title?: string }) {
  return (
    <svg width={(size * 120) / 140} height={size} viewBox="0 0 120 140" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <defs>
        <linearGradient id="ep-lg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6f95c2" /><stop offset=".55" stopColor="#335a8a" /><stop offset="1" stopColor="#1e3a60" /></linearGradient>
        <linearGradient id="ep-lg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f1f4f9" /><stop offset="1" stopColor="#9fb2c9" /></linearGradient>
      </defs>
      <path d="M60 4 L112 16 V64 C112 100 88 122 60 136 C32 122 8 100 8 64 V16 Z" fill="url(#ep-lg2)" />
      <path d="M60 11 L105 21.5 V64 C105 96 84 115.5 60 128.5 C36 115.5 15 96 15 64 V21.5 Z" fill="url(#ep-lg1)" />
      <path d="M41 32 H66 C80 32 88 40 88 53 C88 66 80 74 66 74 H55 V104 H41 Z M55 44 V62 H65 C71 62 74 58.5 74 53 C74 47.5 71 44 65 44 Z" fill="url(#ep-lg2)" />
    </svg>
  );
}
