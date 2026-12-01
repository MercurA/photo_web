import { act } from '@testing-library/react'

export function setViewport(width: number, height: number) {
  Object.defineProperty(window, 'innerWidth', { value: width, configurable: true })
  Object.defineProperty(window, 'innerHeight', { value: height, configurable: true })
  act(() => { window.dispatchEvent(new Event('resize')) })
}
