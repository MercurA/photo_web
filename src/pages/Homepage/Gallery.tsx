import type { Ref } from 'react'
import { useFilledCells, useGridColumns } from '../../components/grid/useGrid'
import { edgeClasses } from '../../components/grid/edges'
import { gridColumns } from '../../constants/grid'
import { photos } from '../../data/photos'
import GalleryCell from './GalleryCell'

const CELL_STYLE = 'relative p-4 md:p-6'
const LINE_BELOW = 'rule-h'
const LINE_RIGHT = 'rule-v'

// Ruled grid that always fills whole rows; photos repeat to fill the screen.
// pt-20 = header height (see HEADER_HEIGHT_PX).
export default function Gallery({ ref, onSelect }: { ref: Ref<HTMLElement>; onSelect: (index: number) => void }) {
  const cols = useGridColumns()
  const cells = useFilledCells(photos.length)
  const rows = cells / cols
  return (
    <section ref={ref} className="relative z-10 min-h-svh overflow-clip bg-white pt-20">
      <ul className="grid" style={{ gridTemplateColumns: gridColumns(cols) }}>
        {Array.from({ length: cells }, (_, i) => {
          const index = i % photos.length
          const photo = photos[index]
          const col = i % cols
          const row = Math.floor(i / cols)
          // No closing line on the grid's last column / last row: the screen edge is the border.
          const lines = `${row < rows - 1 ? LINE_BELOW : ''} ${col < cols - 1 ? LINE_RIGHT : ''}`
          return (
            <li key={i} className={`${CELL_STYLE} ${lines} ${edgeClasses(col, cols, row, rows)}`}>
              <GalleryCell photo={photo} onSelect={() => onSelect(index)} />
            </li>
          )
        })}
      </ul>
    </section>
  )
}
