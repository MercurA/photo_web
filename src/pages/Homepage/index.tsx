import { useRef } from 'react'
import { getRouteApi } from '@tanstack/react-router'
import { ROUTES, SEARCH_KEYS } from '../../constants/routes'
import Nav from '../../components/Nav'
import Hero from './Hero'
import Gallery from './Gallery'
import Lightbox from './Lightbox'
import { useSnapScroll } from './hooks/useSnapScroll'
import { useOutOfView } from './hooks/useOutOfView'

const routeApi = getRouteApi(ROUTES.home)

export default function Homepage() {
  const hero = useRef<HTMLElement>(null)
  const gallery = useRef<HTMLElement>(null)
  useSnapScroll(hero, gallery)
  const selected = routeApi.useSearch({ select: (s) => s[SEARCH_KEYS.photo] })
  const navigate = routeApi.useNavigate()
  // Opening pushes history (Back closes it); paging replaces it. Never jump the page scroll.
  const select = (photo?: number, replace = false) =>
    navigate({ search: { [SEARCH_KEYS.photo]: photo }, replace, resetScroll: false })
  const heroGone = useOutOfView(hero)

  return (
    <main>
      <Nav hidden={!heroGone} />
      <Hero ref={hero} />
      <Gallery ref={gallery} onSelect={select} />
      {selected !== undefined && (
        <Lightbox index={selected} onChange={(i) => select(i, true)} onClose={() => select()} />
      )}
    </main>
  )
}
