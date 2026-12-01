import { useState } from 'react'
import Image from '../../components/primitives/Image'
import { LOADING_LABEL } from '../../constants/copy'
import { IMAGE_STATUS, type ImageStatus } from '../../constants/images'
import type { Photo } from '../../data/photos'

const BUTTON_STYLE = 'relative block aspect-[3/4] w-full cursor-pointer disabled:cursor-default'
const FILL_STYLE = 'absolute inset-0 bg-black/5'
const IMAGE_STYLE = 'absolute inset-0 h-full w-full object-cover transition-opacity duration-300'
const PENDING_STYLE = 'opacity-0'

// Each cell owns its loading state: skeleton while loading, the image once it exists,
// and a plain empty box (no <img>, so no broken-image icon) if it fails.
export default function GalleryCell({ photo, onSelect }: { photo: Photo; onSelect: () => void }) {
  const [status, setStatus] = useState<ImageStatus>(IMAGE_STATUS.loading)
  const failed = status === IMAGE_STATUS.error
  return (
    <button onClick={onSelect} disabled={failed} className={BUTTON_STYLE}>
      {status === IMAGE_STATUS.loading && <span role="status" aria-label={LOADING_LABEL} className={`${FILL_STYLE} animate-pulse`} />}
      {failed && <span aria-hidden className={FILL_STYLE} />}
      {!failed && (
        <Image
          src={photo.src}
          alt={photo.alt}
          onLoad={() => setStatus(IMAGE_STATUS.loaded)}
          onError={() => setStatus(IMAGE_STATUS.error)}
          className={`${IMAGE_STYLE} ${status === IMAGE_STATUS.loaded ? '' : PENDING_STYLE}`}
        />
      )}
    </button>
  )
}
