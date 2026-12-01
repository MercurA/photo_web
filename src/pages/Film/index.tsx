import { useEffect, useRef, type CSSProperties } from 'react'
import Nav from '../../components/Nav'
import { NO_SCROLLBAR_CLASS } from '../../constants/dom'
import { FILM, FILM_HEIGHT_VAR, filmFrames } from '../../constants/film'
import Frame from './Frame'
import { useFilmScroll } from './hooks/useFilmScroll'
import { useSwipe } from './hooks/useSwipe'

// Experimental redesign: scroll slides a strip of negative; the centred frame turns to colour.
export default function Film() {
  const section = useRef<HTMLElement>(null)
  const strip = useRef<HTMLDivElement>(null)
  const step = useFilmScroll(section, strip)
  const swipe = useSwipe(() => step(-1), () => step(1))
  useEffect(() => {
    const classes = document.documentElement.classList
    classes.add(NO_SCROLLBAR_CLASS)
    return () => classes.remove(NO_SCROLLBAR_CLASS)
  }, [])
  return (
    <main className="bg-neutral-950">
      <Nav />
      <section ref={section} className="relative h-svh md:h-[var(--film-height)]" style={{ [FILM_HEIGHT_VAR]: `calc(100svh + ${(FILM.frameCount - 1) * FILM.scrollPerFrameSvh}svh)` } as CSSProperties}>
        <div className="sticky top-0 flex h-svh items-center overflow-hidden" {...swipe}>
          <div ref={strip} className="flex w-max gap-1 will-change-transform ml-[50vw]">
            {filmFrames.map((frame, i) => <Frame key={frame.src} frame={frame} n={i + 1} />)}
          </div>
        </div>
      </section>
    </main>
  )
}
