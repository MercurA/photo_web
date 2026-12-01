import { Link } from '@tanstack/react-router'
import { NAV_LABELS } from '../constants/copy'
import { ROUTES } from '../constants/routes'

const LINK_STYLE = 'px-3 py-1.5 text-sm font-medium transition-colors hover:bg-black hover:text-white'
const BASE_STYLE = 'fixed top-4 left-1/2 z-50 -translate-x-1/2 rounded-md bg-white/90 p-1 text-black backdrop-blur transition-opacity duration-300'
const HIDDEN_STYLE = 'pointer-events-none opacity-0'

export default function Nav({ hidden = false }: { hidden?: boolean }) {
  return (
    <nav className={`${BASE_STYLE} ${hidden ? HIDDEN_STYLE : ''}`} aria-hidden={hidden}>
      <Link to={ROUTES.home} className={LINK_STYLE} tabIndex={hidden ? -1 : undefined}>{NAV_LABELS.home}</Link>
      <Link to={ROUTES.about} className={LINK_STYLE} tabIndex={hidden ? -1 : undefined}>{NAV_LABELS.about}</Link>
    </nav>
  )
}
