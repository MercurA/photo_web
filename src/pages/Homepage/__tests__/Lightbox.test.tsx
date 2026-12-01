import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DIALOG_ROLE, KEYS } from '../../../constants/dom'
import Lightbox from '../Lightbox'

vi.mock('../../../data/photos', () => ({
  photos: [1, 2, 3].map((n) => ({ id: n, src: `/t${n}.jpg`, full: `/f${n}.jpg`, alt: `photo ${n}` })),
}))

const setup = (index: number) => {
  const onChange = vi.fn()
  const onClose = vi.fn()
  render(<Lightbox index={index} onChange={onChange} onClose={onClose} />)
  return { onChange, onClose }
}

describe('Lightbox', () => {
  it('arrow keys page through photos and wrap around', () => {
    const { onChange } = setup(0)
    fireEvent.keyDown(window, { key: KEYS.left })
    expect(onChange).toHaveBeenLastCalledWith(2)
    fireEvent.keyDown(window, { key: KEYS.right })
    expect(onChange).toHaveBeenLastCalledWith(1)
  })

  it('closes on Escape and on a click outside the image, not on the image', () => {
    const { onClose } = setup(1)
    fireEvent.click(screen.getByAltText('photo 2'))
    expect(onClose).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole(DIALOG_ROLE))
    expect(onClose).toHaveBeenCalledTimes(1)
    fireEvent.keyDown(window, { key: KEYS.escape })
    expect(onClose).toHaveBeenCalledTimes(2)
  })
})
