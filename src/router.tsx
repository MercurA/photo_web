import { createRootRoute, createRoute, createRouter, Outlet } from '@tanstack/react-router'
import { ROUTES } from './constants/routes'
import About from './pages/About'
import Film from './pages/Film'

const rootRoute = createRootRoute({ component: Outlet })
const homeRoute = createRoute({ getParentRoute: () => rootRoute, path: ROUTES.home, component: Film })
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
