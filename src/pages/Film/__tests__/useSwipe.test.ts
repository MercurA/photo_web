import type { TouchEvent } from 'react'
import { renderHook } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useSwipe } from '../hooks/useSwipe'

const touch = (x: number) => ({ touches: [{ clientX: x }], changedTouches: [{ clientX: x }] }) as unknown as TouchEvent

describe('useSwipe', () => {
  const swipe = (from: number, to: number) => {
    const prev = vi.fn()
    const next = vi.fn()
    const { result } = renderHook(() => useSwipe(prev, next))
    result.current.onTouchStart(touch(from))
    result.current.onTouchEnd(touch(to))
    return { prev, next }
  }

  it('swipe left goes next, swipe right goes prev', () => {
    expect(swipe(200, 100).next).toHaveBeenCalled()
    expect(swipe(100, 200).prev).toHaveBeenCalled()
  })

  it('ignores short drags', () => {
    const { prev, next } = swipe(100, 120)
    expect(prev).not.toHaveBeenCalled()
    expect(next).not.toHaveBeenCalled()
  })
})
