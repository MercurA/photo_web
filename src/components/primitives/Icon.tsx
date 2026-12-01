import type { ReactNode } from 'react'
import { ICON_VIEWBOX } from '../../constants/icons'

export default function Icon({ children, size = 24 }: { children: ReactNode; size?: number }) {
  return (
    <svg width={size} height={size} viewBox={ICON_VIEWBOX} fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
      {children}
    </svg>
  )
}
