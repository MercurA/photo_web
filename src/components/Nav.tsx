import { Link } from '@tanstack/react-router'
import { NAV_LABELS } from '../constants/copy'
import { gridColumns, menuCellIndex } from '../constants/grid'
import { ROUTES } from '../constants/routes'
import { edgeClasses } from './grid/edges'
import { useGridColumns } from './grid/useGrid'

const BASE_STYLE = 'fixed inset-x-0 top-0 z-50 bg-white text-black transition-opacity duration-300'
const HIDDEN_STYLE = 'pointer-events-none opacity-0'
const BOTTOM_LINE = 'rule-h relative' // line under the cell (spans every column in the menu row)
const SIDE_LINE = 'rule-v' // vertical line on the cell's right edge
const STUB = 'rule-stub' // short vertical tick where a gallery line meets the header's bottom line
const TOP_ROW_STYLE = 'h-8'
const MENU_ROW_STYLE = 'flex h-12 items-center justify-around px-2 text-sm'

// Header = two grid rows with the same columns as the gallery below, so the lines continue unbroken.
export default function Nav({ hidden = false }: { hidden?: boolean }) {
  const cols = useGridColumns()
  const tabIndex = hidden ? -1 : undefined
  const cells = Array.from({ length: cols }, (_, i) => i)
  const menuCell = menuCellIndex(cols)
  const isMenuEdge = (i: number) => i === menuCell || i === menuCell - 1
  return (
    <nav className={`${BASE_STYLE} ${hidden ? HIDDEN_STYLE : ''}`} aria-hidden={hidden}>
      <div className="grid" style={{ gridTemplateColumns: gridColumns(cols) }}>
        {cells.map((i) => (
          // Only lines that bound the menu cell exist up here; the rest stop at the gallery.
          <div key={`top-${i}`} className={`relative ${edgeClasses(i, cols, 0, Infinity)} ${TOP_ROW_STYLE} ${isMenuEdge(i) ? SIDE_LINE : ''} ${i === menuCell ? BOTTOM_LINE : ''}`} />
        ))}
        {cells.map((i) => (
          <div key={`menu-${i}`} className={`${BOTTOM_LINE} ${edgeClasses(i, cols, 1, Infinity)} ${isMenuEdge(i) ? SIDE_LINE : i < cols - 1 ? STUB : ''} ${MENU_ROW_STYLE}`}>
            {i === menuCell && (
              <>
                <Link to={ROUTES.home} tabIndex={tabIndex}>{NAV_LABELS.home}</Link>
                <Link to={ROUTES.about} tabIndex={tabIndex}>{NAV_LABELS.about}</Link>
              </>
            )}
          </div>
        ))}
      </div>
    </nav>
  )
}
