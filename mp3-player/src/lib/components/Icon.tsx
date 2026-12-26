import type { ReactNode } from 'react'

const iconPaths: Record<string, ReactNode> = {
  home: <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  library: <><path d="M4 5v14M9 5v14M14 5v8" /><path d="m18 5 3 13" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  heart: <path d="M20.8 8.7c0 5.2-8.8 10.2-8.8 10.2S3.2 13.9 3.2 8.7A4.7 4.7 0 0 1 12 6.1a4.7 4.7 0 0 1 8.8 2.6Z" />,
  play: <path d="m8 5 12 7-12 7z" fill="currentColor" stroke="none" />,
  pause: <path d="M8 5h3v14H8zM15 5h3v14h-3z" fill="currentColor" stroke="none" />,
  next: <path d="m5 5 11 7-11 7zM19 5v14" fill="currentColor" stroke="none" />,
  previous: <path d="m19 5-11 7 11 7zM5 5v14" fill="currentColor" stroke="none" />,
  shuffle: <path d="m18 14 4 4-4 4M18 2l4 4-4 4M2 18h2.5c5 0 6-12 11-12H22M2 6h2.5c1.6 0 2.7 1.2 3.6 2.8M13 15.2c.8 1.6 1.8 2.8 3.5 2.8H22" />,
  repeat: <path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3" />,
  volume: <path d="M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18 5a9 9 0 0 1 0 14" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  upload: <><path d="M12 16V4m-5 5 5-5 5 5" /><path d="M4 16v4h16v-4" /></>,
  folder: <path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />,
  music: <><path d="M9 18V5l12-2v13" /><path d="M9 9l12-2" /><ellipse cx="6" cy="18" rx="3" ry="2" /><ellipse cx="18" cy="16" rx="3" ry="2" /></>,
  close: <path d="m18 6-12 12M6 6l12 12" />,
}

export type IconName = keyof typeof iconPaths

interface IconProps {
  name: IconName
  size?: number
}

export default function Icon({ name, size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {iconPaths[name]}
    </svg>
  )
}
