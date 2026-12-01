import type { ImgHTMLAttributes } from 'react'
import { IMAGE_DECODING, IMAGE_LOADING } from '../../constants/dom'

export default function Image({ className, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  return <img loading={IMAGE_LOADING} decoding={IMAGE_DECODING} className={className} {...props} />
}
