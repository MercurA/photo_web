import { useEffect, useState } from 'react'
import { DETAIL_DUMMY_TEXT, FILM_LABELS } from '../../constants/copy'
import { FILM } from '../../constants/film'
import type { FilmFrame } from '../../constants/film'
import Image from '../../components/primitives/Image'
import { captionParts } from './FrameCaption'

type Box = { left: number; top: number; width: number; height: number }

// Where the extracted photo ends up: left half on desktop, upper area on phones.
const targetBox = (): Box => {
  const w = window.innerWidth
  const h = window.innerHeight
  return w < 768
    ? { left: w * 0.04, top: h * 0.14, width: w * 0.92, height: h * 0.42 }
    : { left: w * 0.05, top: h * 0.16, width: w * 0.5, height: h * 0.68 }
}
const fromRect = (r: DOMRect): Box => ({ left: r.left, top: r.top, width: r.width, height: r.height })

// The photo pulled out of the negative: flies from its frame to the left; amber "neon" text switches on at the right.
export default function Detail({ frame, from, closing, fadeOut }: { frame: FilmFrame; from: DOMRect; closing: boolean; fadeOut: boolean }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setOpen(true)))
    return () => cancelAnimationFrame(id)
  }, [])
  const box = open && !closing ? targetBox() : fromRect(from)
  const mobile = window.innerWidth < 768
  const t = targetBox()
  return (
    <div className="pointer-events-none fixed inset-0 z-[60] transition-opacity" style={{ opacity: fadeOut ? 0 : 1, transitionDuration: `${FILM.detailReturnFadeMs}ms` }}>
      <div className="absolute" style={{ ...box, transition: `all ${FILM.detailMs}ms cubic-bezier(.65,0,.25,1)` }}>
        <Image src={frame.src} alt={frame.title} loading="eager" className="size-full object-contain" />
      </div>
      <div
        className={`absolute font-mono text-amber-400 ${open && !closing ? '[animation:neon-on_1.6s_.55s_both]' : 'opacity-0'}`}
        style={mobile
          ? { left: t.left, top: t.top + t.height + 24, width: t.width }
          : { left: window.innerWidth * 0.6, top: t.top, width: window.innerWidth * 0.32 }}
      >
        <p className="text-sm tracking-widest [text-shadow:0_0_6px_#f59e0b,0_0_18px_#f59e0b]">{captionParts(frame).join(FILM_LABELS.separator)}</p>
        <p className="mt-6 text-xs leading-relaxed tracking-wide text-amber-400/80 [text-shadow:0_0_5px_#f59e0b]">{DETAIL_DUMMY_TEXT}</p>
      </div>
    </div>
  )
}
