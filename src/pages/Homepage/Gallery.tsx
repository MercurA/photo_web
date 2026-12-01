import type { Ref } from 'react'
import Image from '../../components/primitives/Image'
import { photos } from '../../data/photos'

const IMAGE_STYLE = 'aspect-[3/4] w-full object-cover'

export default function Gallery({ ref, onSelect }: { ref: Ref<HTMLElement>; onSelect: (index: number) => void }) {
  return (
    <section ref={ref} className="relative z-10 min-h-svh bg-white px-6 pt-24 pb-16 md:px-10">
      <ul className="grid grid-cols-2 gap-x-6 gap-y-16 md:grid-cols-4 lg:grid-cols-7">
        {photos.map((photo, i) => (
          <li key={photo.id}>
            <button onClick={() => onSelect(i)} className="block w-full cursor-pointer">
              <Image src={photo.src} alt={photo.alt} className={IMAGE_STYLE} />
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
