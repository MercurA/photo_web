import { describe, expect, it } from 'vitest'
import { photos } from '../data/photos'
import { validatePhotoSearch } from '../router'

describe('validatePhotoSearch', () => {
  it('keeps a valid photo index', () => {
    expect(validatePhotoSearch({ photo: 0 })).toEqual({ photo: 0 })
    expect(validatePhotoSearch({ photo: String(photos.length - 1) })).toEqual({ photo: photos.length - 1 })
  })

  it('drops out-of-range and non-numeric values', () => {
    for (const photo of [photos.length, -1, 'abc', 1.5, undefined]) {
      expect(validatePhotoSearch({ photo })).toEqual({ photo: undefined })
    }
  })
})
