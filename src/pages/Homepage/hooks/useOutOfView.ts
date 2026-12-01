import { useEffect, useState, type RefObject } from 'react'

/** True once the referenced element has fully left the viewport. */
export function useOutOfView(target: RefObject<HTMLElement | null>) {
  const [outOfView, setOutOfView] = useState(false)

  useEffect(() => {
    const el = target.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setOutOfView(!entry.isIntersecting))
    observer.observe(el)
    return () => observer.disconnect()
  }, [target])

  return outOfView
}
