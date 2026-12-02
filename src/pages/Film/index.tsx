import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Nav from '../../components/Nav'
import { FILM, filmFrames } from '../../constants/film'
import Detail from './Detail'
import Frame from './Frame'
import { useFilmScroll } from './hooks/useFilmScroll'
import { useSwipe } from './hooks/useSwipe'

// idle: strip browsing | centering: a side frame is sliding to the centre | open: photo extracted to the left | closing: photo flying back | returning: strip fading back in
type Phase = 'idle' | 'centering' | 'open' | 'closing' | 'returning'

// Experimental redesign: scroll slides a strip of negative; the centred frame turns to colour.
// Clicking a frame flashes the screen and pulls the photo out of the negative.
export default function Film() {
  const section = useRef<HTMLElement>(null)
  const strip = useRef<HTMLDivElement>(null)
  const locked = useRef(false)
  const [phase, setPhase] = useState<Phase>('idle')
  const [flash, setFlash] = useState(false)
  const [picked, setPicked] = useState<{ index: number; rect: DOMRect } | null>(null)
  const { step, goTo } = useFilmScroll(section, strip, locked)
  const swipe = useSwipe(() => step(-1), () => step(1))
  useEffect(() => {
    const classes = document.documentElement.classList
    classes.add('no-scrollbar')
    return () => classes.remove('no-scrollbar')
  }, [])
  useEffect(() => {
    locked.current = phase !== 'idle' // stops strip scrolling/swiping while a photo is open
    document.documentElement.style.overflow = phase === 'idle' ? '' : 'hidden'
    return () => { document.documentElement.style.overflow = '' }
  }, [phase])
  useEffect(() => {
    if (phase !== 'closing' && phase !== 'returning') return
    const ms = phase === 'closing' ? FILM.detailMs : FILM.detailReturnFadeMs
    const id = window.setTimeout(() => {
      if (phase === 'closing') setPhase('returning')
      else { setPhase('idle'); setPicked(null) }
    }, ms)
    return () => clearTimeout(id)
  }, [phase])
  const hidden = phase === 'open' || phase === 'closing'
  // Only the centred frame opens; a side frame first glides to the centre, then the same sequence runs.
  const open = async (index: number, frameImage: HTMLElement) => {
    if (phase !== 'idle') return
    setPhase('centering')
    await goTo(index)
    setPicked({ index, rect: frameImage.getBoundingClientRect() })
    setFlash(true)
    setPhase('open')
  }
  return (
    <main className="bg-neutral-950">
      <Nav onBack={phase === 'open' ? () => setPhase('closing') : undefined} />
      {flash && <div aria-hidden onAnimationEnd={() => setFlash(false)} className="pointer-events-none fixed inset-0 z-[70] bg-white [animation:flash_var(--flash-ms)_ease-out_both]" style={{ '--flash-ms': `${FILM.flashMs}ms` } as CSSProperties} />}
      <section ref={section} className="relative h-svh md:h-[var(--film-height)]" style={{ '--film-height': `calc(100svh + ${(FILM.frameCount - 1) * FILM.scrollPerFrameSvh}svh)` } as CSSProperties}>
        <div className="sticky top-0 flex h-svh items-center overflow-hidden" {...swipe}>
          <div
            ref={strip}
            className={`ml-[50vw] flex w-max gap-1 will-change-transform ${hidden ? 'opacity-0' : 'opacity-100'}`}
            style={{ transition: hidden ? 'none' : `opacity ${FILM.detailReturnFadeMs}ms` }} // vanishes at once on click, fades back in on return
          >
            {filmFrames.map((frame, i) => <Frame key={frame.src} frame={frame} n={i + 1} onOpen={(image) => open(i, image)} />)}
          </div>
        </div>
      </section>
      {picked && <Detail frame={filmFrames[picked.index]} from={picked.rect} closing={phase === 'closing' || phase === 'returning'} fadeOut={phase === 'returning'} />}
    </main>
  )
}
