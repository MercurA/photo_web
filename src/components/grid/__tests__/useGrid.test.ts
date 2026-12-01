import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { setViewport } from '../../../test/viewport'
import { useGridColumns } from '../useGrid'

describe('useGridColumns', () => {
  it('uses 3 columns below 1024px and 7 from 1024px', () => {
    setViewport(1023, 800)
    const { result } = renderHook(() => useGridColumns())
    expect(result.current).toBe(3)
    setViewport(1024, 800)
    expect(result.current).toBe(7)
  })
})
