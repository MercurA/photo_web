import { createRootRoute, createRoute, createRouter, Outlet } from '@tanstack/react-router'
import { ROUTES, SEARCH_KEYS } from './constants/routes'
import { photos } from './data/photos'
import About from './pages/About'
import Homepage from './pages/Homepage'

export function validatePhotoSearch(search: Record<string, unknown>): { [SEARCH_KEYS.photo]?: number } {
  const i = Number(search[SEARCH_KEYS.photo])
  return { [SEARCH_KEYS.photo]: Number.isInteger(i) && i >= 0 && i < photos.length ? i : undefined }
}

const rootRoute = createRootRoute({ component: Outlet })
const homeRoute = createRoute({ getParentRoute: () => rootRoute, path: ROUTES.home,
  component: Homepage,
  // ?photo=<index> opens the lightbox; anything invalid is ignored.
  validateSearch: validatePhotoSearch,
})
const aboutRoute = createRoute({ getParentRoute: () => rootRoute, path: ROUTES.about, component: About })

export const router = createRouter({
  routeTree: rootRoute.addChildren([homeRoute, aboutRoute]),
  scrollRestoration: true,
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
