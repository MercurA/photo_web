import { describe, expect, it } from 'vitest'
import { negativeAmount } from '../hooks/useFilmScroll'

describe('negativeAmount', () => {
  it('is colour at centre, negative a frame away, symmetric', () => {
    expect(negativeAmount(0)).toBe(0)
    expect(negativeAmount(1)).toBe(1)
    expect(negativeAmount(-0.45)).toBeCloseTo(negativeAmount(0.45))
    expect(negativeAmount(0.45)).toBeGreaterThan(0)
    expect(negativeAmount(0.45)).toBeLessThan(1)
  })
})
