import { Link } from '@tanstack/react-router'
import { NAV_LABELS } from '../constants/copy'
import { gridColumns, menuCellIndex } from '../constants/grid'
import { ROUTES } from '../constants/routes'
import { useGridColumns } from './grid/useGrid'

const BASE_STYLE = 'fixed inset-x-0 top-0 z-50 bg-neutral-950 text-white'
const LINK_STYLE = 'uppercase tracking-wide md:tracking-wider'
const TOP_ROW_STYLE = 'h-8'
const MENU_ROW_STYLE = 'flex h-12 items-center justify-around gap-2 px-2 text-xs md:text-sm'

// Header = a spacer row plus a row with a 3/7-column grid; the menu sits in the middle column.
// `onBack` swaps the menu for a Back button in the same spot.
export default function Nav({ onBack }: { onBack?: () => void }) {
  const cols = useGridColumns()
  return (
    <nav className={BASE_STYLE}>
      <div className={TOP_ROW_STYLE} />
      <div className="grid" style={{ gridTemplateColumns: gridColumns(cols) }}>
        <div className={MENU_ROW_STYLE} style={{ gridColumn: menuCellIndex(cols) + 1 }}>
          {onBack ? (
            <button type="button" onClick={onBack} className={`${LINK_STYLE} cursor-pointer`}>{NAV_LABELS.back}</button>
          ) : (
            <>
              <Link to={ROUTES.home} className={LINK_STYLE}>{NAV_LABELS.home}</Link>
              <Link to={ROUTES.about} className={LINK_STYLE}>{NAV_LABELS.about}</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
