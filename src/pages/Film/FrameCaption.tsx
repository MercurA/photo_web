import { FILM_LABELS } from '../../constants/copy'
import type { FilmFrame } from '../../constants/film'

// Tiny amber edge print under each frame, per photo: Title · ISO · f-stop · film/camera · lens.
export default function FrameCaption({ title, iso, fStop, film, lens }: Omit<FilmFrame, 'src'>) {
  const parts = [title, `${FILM_LABELS.iso} ${iso}`, `${FILM_LABELS.fStop}${fStop}`, film, lens]
  return <span className="absolute -top-0.5 left-3 max-w-[75%] truncate font-mono text-[9px] tracking-widest text-amber-400/70">{parts.join(FILM_LABELS.separator)}</span>
}
