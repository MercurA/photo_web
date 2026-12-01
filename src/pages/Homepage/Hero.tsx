import type { Ref } from 'react'
import Image from '../../components/primitives/Image'
import { IMAGE_LOADING_EAGER } from '../../constants/dom'
import { heroPhoto } from '../../data/photos'
import { EMPTY_ALT, SITE_NAME } from '../../constants/copy'

const IMAGE_STYLE = 'absolute inset-0 h-full w-full scale-110 object-cover blur-sm'

export default function Hero({ ref }: { ref: Ref<HTMLElement> }) {
  return (
    <>
    {/* Fixed layer: the gallery scrolls over the image and the title. */}
    <section className="fixed inset-0 z-0 h-svh w-full overflow-hidden bg-black">
      <Image src={heroPhoto} alt={EMPTY_ALT} loading={IMAGE_LOADING_EAGER} className={IMAGE_STYLE} />
      <div className="absolute inset-0 bg-black/20" />
      <h1
        className="absolute inset-0 flex items-center justify-center font-normal leading-none tracking-tight text-white
                   [writing-mode:vertical-rl] [text-orientation:upright] text-[10svh] md:[writing-mode:horizontal-tb] md:[text-orientation:mixed] md:text-[17vw] md:tracking-wider"
      >
        {SITE_NAME}
      </h1>
    </section>
    {/* In-flow spacer that reserves the hero's scroll height; also the scroll-back target. */}
    <section ref={ref} className="h-svh" aria-hidden />
    </>
  )
}
