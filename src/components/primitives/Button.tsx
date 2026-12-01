import type { ButtonHTMLAttributes } from 'react'

export default function Button({ className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`px-3 py-1.5 text-sm font-medium transition-colors hover:bg-black hover:text-white ${className}`}
      {...props}
    />
  )
}
