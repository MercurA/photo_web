import { fireEvent, render, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { setViewport } from '../../../test/viewport'
import Gallery from '../Gallery'

const photoList = vi.hoisted(() => ({ value: [] as { id: number; src: string; full: string; alt: string }[] }))
vi.mock('../../../data/photos', () => ({ get photos() { return photoList.value } }))

const makePhotos = (n: number) =>
  Array.from({ length: n }, (_, i) => ({ id: i + 1, src: `/thumb-${i + 1}.jpg`, full: `/full-${i + 1}.jpg`, alt: `photo ${i + 1}` }))
const renderGallery = (onSelect = vi.fn()) => ({ onSelect, ...render(<Gallery ref={null} onSelect={onSelect} />) })
const cells = () => screen.getAllByRole('listitem')

beforeEach(() => {
  setViewport(1440, 900) // 7 columns, 4 rows needed to fill the screen
  photoList.value = makePhotos(2)
})

describe('repeat sequence', () => {
  it('repeats 2 photos in order until whole rows fill the screen', () => {
    renderGallery()
    expect(cells()).toHaveLength(28) // 7 cols x 4 rows
    const srcs = screen.getAllByRole('img').map((img) => img.getAttribute('src'))
    expect(srcs.slice(0, 6)).toEqual(['/thumb-1.jpg', '/thumb-2.jpg', '/thumb-1.jpg', '/thumb-2.jpg', '/thumb-1.jpg', '/thumb-2.jpg'])
  })

  it('never ends on a partial row, even with many photos', () => {
    photoList.value = makePhotos(40)
    renderGallery()
    expect(cells()).toHaveLength(42) // 6 rows of 7; the last 2 cells wrap back to photos 1-2
    expect(screen.getAllByRole('img')[41]).toHaveAttribute('src', '/thumb-2.jpg')
  })

  it('selecting a repeated cell reports the real photo index', () => {
    const { onSelect } = renderGallery()
    fireEvent.click(within(cells()[3]).getByRole('button')) // 4th cell -> photo 2
    expect(onSelect).toHaveBeenCalledWith(1)
  })
})

describe('loading states', () => {
  it('every cell starts in its own loading state', () => {
    renderGallery()
    expect(screen.getAllByRole('status')).toHaveLength(28)
  })

  it('a cell shows its image once loaded, without affecting other cells', () => {
    renderGallery()
    fireEvent.load(screen.getAllByRole('img')[0])
    expect(screen.getAllByRole('status')).toHaveLength(27)
    expect(within(cells()[0]).queryByRole('status')).not.toBeInTheDocument()
    expect(within(cells()[0]).getByRole('img')).not.toHaveClass('opacity-0')
    expect(within(cells()[1]).getByRole('status')).toBeInTheDocument()
  })

  it('does not render a broken image when a photo fails to load', () => {
    const { onSelect } = renderGallery()
    fireEvent.error(screen.getAllByRole('img')[0])
    expect(within(cells()[0]).queryByRole('img')).not.toBeInTheDocument()
    expect(within(cells()[0]).queryByRole('status')).not.toBeInTheDocument()
    fireEvent.click(within(cells()[0]).getByRole('button'))
    expect(onSelect).not.toHaveBeenCalled()
    expect(within(cells()[1]).getByRole('img')).toBeInTheDocument() // others unaffected
  })

  it('renders nothing (and does not crash) when there are no photos', () => {
    photoList.value = []
    renderGallery()
    expect(screen.queryAllByRole('listitem')).toHaveLength(0)
  })
})
