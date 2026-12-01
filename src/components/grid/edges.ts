import { EDGE_CLASSES } from '../../constants/grid'

/** Classes that stop a cell's lines from overshooting past the grid's outer ends (and inset horizontals from the screen edge). */
export function edgeClasses(col: number, cols: number, row: number, rows: number) {
  return [
    col === 0 && EDGE_CLASSES.left,
    col === cols - 1 && EDGE_CLASSES.right,
    row === 0 && EDGE_CLASSES.top,
    row === rows - 1 && EDGE_CLASSES.bottom,
  ].filter(Boolean).join(' ')
}
