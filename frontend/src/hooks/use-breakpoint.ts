import { useEffect, useState } from 'react'

export type Breakpoint = 'mobile' | 'tablet' | 'desktop'

export const TABLET_MIN_WIDTH = 768
export const DESKTOP_MIN_WIDTH = 1280

export function getBreakpointFromWidth(width: number): Breakpoint {
  if (width >= DESKTOP_MIN_WIDTH) {
    return 'desktop'
  }
  if (width >= TABLET_MIN_WIDTH) {
    return 'tablet'
  }
  return 'mobile'
}

export interface UseBreakpointResult {
  breakpoint: Breakpoint
  width: number
  isMobile: boolean
  isTablet: boolean
  isDesktop: boolean
}

export function useBreakpoint(): UseBreakpointResult {
  const [width, setWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : DESKTOP_MIN_WIDTH,
  )

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }
    const handleResize = () => {
      setWidth(window.innerWidth)
    }
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const breakpoint = getBreakpointFromWidth(width)

  return {
    breakpoint,
    width,
    isMobile: breakpoint === 'mobile',
    isTablet: breakpoint === 'tablet',
    isDesktop: breakpoint === 'desktop',
  }
}
