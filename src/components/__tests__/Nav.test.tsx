import { render, screen } from '@testing-library/react'
import { createMemoryHistory, createRootRoute, createRouter, RouterProvider } from '@tanstack/react-router'
import { describe, expect, it } from 'vitest'
import { NAV_LABELS } from '../../constants/copy'
import { setViewport } from '../../test/viewport'
import Nav from '../Nav'

const renderNav = async () => {
  const root = createRootRoute({ component: () => <Nav /> })
  const router = createRouter({ routeTree: root, history: createMemoryHistory({ initialEntries: ['/'] }) })
  render(<RouterProvider router={router as never} />)
  return { home: await screen.findByText(NAV_LABELS.home), about: await screen.findByText(NAV_LABELS.about) }
}

describe('Nav', () => {
  it('keeps both links together in the middle cell so resizing cannot split them', async () => {
    setViewport(1440, 900) // 7 columns -> middle is the 4th cell
    const { home, about } = await renderNav()
    const cell = home.closest('div')!
    expect(about.closest('div')).toBe(cell)
    expect(cell.style.gridColumn).toBe('4')
  })
})
