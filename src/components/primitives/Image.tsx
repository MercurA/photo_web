import type { ImgHTMLAttributes } from 'react'

export default function Image({ className, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  return <img loading="lazy" decoding="async" className={className} {...props} />
}
