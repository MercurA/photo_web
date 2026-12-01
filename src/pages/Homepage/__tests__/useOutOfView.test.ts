import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { EDGE_TOUCH_MARGIN } from '../../../constants/dom'
import { useOutOfView } from '../hooks/useOutOfView'

afterEach(() => vi.unstubAllGlobals())

describe('useOutOfView', () => {
  it('flips when the element leaves the viewport, and ignores a mere edge touch', () => {
    let notify: (entries: { isIntersecting: boolean }[]) => void = () => {}
    let options: IntersectionObserverInit | undefined
    vi.stubGlobal('IntersectionObserver', class {
      constructor(cb: typeof notify, opts?: IntersectionObserverInit) { notify = cb; options = opts }
      observe() {}
      disconnect() {}
    })
    const { result } = renderHook(() => useOutOfView({ current: document.createElement('div') }))
    expect(result.current).toBe(false)
    act(() => notify([{ isIntersecting: false }]))
    expect(result.current).toBe(true)
    expect(options?.rootMargin).toBe(EDGE_TOUCH_MARGIN)
  })
})
