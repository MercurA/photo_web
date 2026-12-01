import { render, screen } from '@testing-library/react'
import { createMemoryHistory, createRootRoute, createRouter, RouterProvider } from '@tanstack/react-router'
import { describe, expect, it } from 'vitest'
import { NAV_LABELS } from '../../constants/copy'
import { setViewport } from '../../test/viewport'
import Nav from '../Nav'

const renderNav = async (hidden = false) => {
  const root = createRootRoute({ component: () => <Nav hidden={hidden} /> })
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
    expect(Array.from(cell.parentElement!.children).indexOf(cell) % 7).toBe(3)
  })

  it('is hidden from tab order and screen readers while the hero is showing', async () => {
    const { home } = await renderNav(true)
    expect(home).toHaveAttribute('tabindex', '-1')
    expect(home.closest('nav')).toHaveAttribute('aria-hidden', 'true')
  })
})
