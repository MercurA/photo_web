import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { setViewport } from '../../../test/viewport'
import { edgeClasses } from '../edges'
import { useFilledCells, useGridColumns } from '../useGrid'

describe('useGridColumns', () => {
  it('uses 3 columns below 1024px and 7 from 1024px', () => {
    setViewport(1023, 800)
    const { result } = renderHook(() => useGridColumns())
    expect(result.current).toBe(3)
    setViewport(1024, 800)
    expect(result.current).toBe(7)
  })
})

describe('useFilledCells', () => {
  it('fills the screen with whole rows when there are few photos', () => {
    setViewport(1440, 900)
    expect(renderHook(() => useFilledCells(2)).result.current).toBe(28)
  })

  it('rounds many photos up to whole rows', () => {
    setViewport(1440, 900)
    expect(renderHook(() => useFilledCells(40)).result.current).toBe(42)
  })

  it('is 0 with no photos', () => {
    expect(renderHook(() => useFilledCells(0)).result.current).toBe(0)
  })
})

describe('edgeClasses', () => {
  it('flags only outer ends', () => {
    expect(edgeClasses(1, 3, 1, 3)).toBe('')
    expect(edgeClasses(0, 3, 0, 3)).toContain('--over-l')
    expect(edgeClasses(0, 3, 0, 3)).toContain('--over-top')
    expect(edgeClasses(2, 3, 2, 3)).toContain('--over-r')
    expect(edgeClasses(2, 3, 2, 3)).toContain('--over-b')
  })
})
