import { FILM_LABELS, FILM_OPEN_LABEL } from '../../constants/copy'
import { FILM } from '../../constants/film'
import type { FilmFrame } from '../../constants/film'
import Image from '../../components/primitives/Image'
import FrameCaption from './FrameCaption'

const HOLES = Array.from({ length: FILM.perfsPerFrame }, (_, i) => i)
const BAND = 'flex h-7 items-center justify-around px-1'
const HOLE = 'h-3 w-4 rounded-[3px] bg-neutral-950 shadow-[inset_0_1px_2px_rgba(0,0,0,.8)]'
const EDGE_TEXT = 'absolute left-3 text-[9px] tracking-widest text-amber-400/70 font-mono'

// One frame of 35mm negative: sprocket bands top/bottom, edge print, image under an orange mask.
export default function Frame({ frame: { src, ...caption }, n, onOpen }: { frame: FilmFrame; n: number; onOpen: (image: HTMLElement) => void }) {
  return (
    <div className="relative w-[min(78vw,640px)] shrink-0 bg-[#3b1d0d] px-1 [box-shadow:inset_0_0_30px_rgba(0,0,0,.5)]">
      <div className={BAND}>{HOLES.map((h) => <span key={h} className={HOLE} />)}</div>
      <button type="button" aria-label={FILM_OPEN_LABEL} onClick={(e) => onOpen(e.currentTarget)} className="cursor-amber relative block aspect-[3/2] w-full overflow-hidden bg-[#1a0d06]">
        <Image src={src} alt={FILM_LABELS.frameAlt} loading="eager" className="size-full object-contain [filter:invert(var(--neg,1))]" />
        {/* orange film base, strongest while still a negative */}
        <div className="absolute inset-0 mix-blend-multiply [background:#d9772b] [opacity:var(--neg,1)]" />
      </button>
      <div className={`${BAND} relative`}>
        {HOLES.map((h) => <span key={h} className={HOLE} />)}
        <FrameCaption {...caption} />
        <span className={`${EDGE_TEXT} right-3 left-auto`}>{n}</span>
      </div>
    </div>
  )
}
