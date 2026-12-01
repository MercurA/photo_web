import type { MouseEvent, SyntheticEvent } from 'react'
import Image from '../../components/primitives/Image'
import Icon from '../../components/primitives/Icon'
import { LIGHTBOX_LABELS } from '../../constants/copy'
import { DIALOG_ROLE, IMAGE_LOADING_EAGER } from '../../constants/dom'
import { ARROW_LEFT_PATH, ARROW_RIGHT_PATH, EYE_PATH, EYE_PUPIL } from '../../constants/icons'
import { photos } from '../../data/photos'
import { useLightboxKeys } from './hooks/useLightboxKeys'
import { useSwipe } from './hooks/useSwipe'

const ARROW_STYLE = 'absolute top-1/2 hidden -translate-y-1/2 p-3 text-white md:block'
const stop = (e: SyntheticEvent) => e.stopPropagation()

interface Props {
  index: number
  onChange: (index: number) => void
  onClose: () => void
}

export default function Lightbox({ index, onChange, onClose }: Props) {
  const prev = () => onChange((index - 1 + photos.length) % photos.length)
  const next = () => onChange((index + 1) % photos.length)
  useLightboxKeys(prev, next, onClose)
  const swipe = useSwipe(prev, next)
  const photo = photos[index]
  const go = (fn: () => void) => (e: MouseEvent) => { e.stopPropagation(); fn() }

  return (
    <div
      role={DIALOG_ROLE}
      aria-modal
      aria-label={LIGHTBOX_LABELS.dialog}
      onClick={onClose}
      // Keep the homepage scroll handlers from reacting while the viewer is open.
      onWheel={stop}
      onTouchMove={stop}
      {...swipe}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40"
    >
      <div className="relative" onClick={stop}>
        <Image src={photo.full} alt={photo.alt} loading={IMAGE_LOADING_EAGER} className="max-h-[85svh] max-w-[90vw] object-contain" />
        {/* Stage two (routing to the post) is wired later. */}
        <button aria-label={LIGHTBOX_LABELS.view} className="absolute top-3 right-3 cursor-pointer p-2 text-white drop-shadow">
          <Icon><path d={EYE_PATH} /><circle {...EYE_PUPIL} /></Icon>
        </button>
      </div>
      <button aria-label={LIGHTBOX_LABELS.prev} onClick={go(prev)} className={`${ARROW_STYLE} left-4`}>
        <Icon><path d={ARROW_LEFT_PATH} /></Icon>
      </button>
      <button aria-label={LIGHTBOX_LABELS.next} onClick={go(next)} className={`${ARROW_STYLE} right-4`}>
        <Icon><path d={ARROW_RIGHT_PATH} /></Icon>
      </button>
    </div>
  )
}
