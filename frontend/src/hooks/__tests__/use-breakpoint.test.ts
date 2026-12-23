import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  DESKTOP_MIN_WIDTH,
  TABLET_MIN_WIDTH,
  getBreakpointFromWidth,
  useBreakpoint,
} from '@/hooks/use-breakpoint'

const INITIAL_INNER_WIDTH = window.innerWidth

function setWindowWidth(width: number) {
  Object.defineProperty(window, 'innerWidth', {
    writable: true,
    configurable: true,
    value: width,
  })
}

describe('getBreakpointFromWidth', () => {
  it('classifies mobile, tablet, and desktop boundary widths accurately', () => {
    expect(getBreakpointFromWidth(375)).toBe('mobile')
    expect(getBreakpointFromWidth(TABLET_MIN_WIDTH - 1)).toBe('mobile')
    expect(getBreakpointFromWidth(TABLET_MIN_WIDTH)).toBe('tablet')
    expect(getBreakpointFromWidth(DESKTOP_MIN_WIDTH - 1)).toBe('tablet')
    expect(getBreakpointFromWidth(DESKTOP_MIN_WIDTH)).toBe('desktop')
    expect(getBreakpointFromWidth(1440)).toBe('desktop')
  })
})

describe('useBreakpoint', () => {
  afterEach(() => {
    setWindowWidth(INITIAL_INNER_WIDTH)
    vi.restoreAllMocks()
  })

  it('returns mobile state when viewport width is below tablet threshold', () => {
    setWindowWidth(390)

    const { result } = renderHook(() => useBreakpoint())

    expect(result.current).toEqual({
      breakpoint: 'mobile',
      width: 390,
      isMobile: true,
      isTablet: false,
      isDesktop: false,
    })
  })

  it('returns tablet state when viewport width is between tablet and desktop thresholds', () => {
    setWindowWidth(TABLET_MIN_WIDTH)

    const { result } = renderHook(() => useBreakpoint())

    expect(result.current).toEqual({
      breakpoint: 'tablet',
      width: TABLET_MIN_WIDTH,
      isMobile: false,
      isTablet: true,
      isDesktop: false,
    })
  })

  it('returns desktop state when viewport width meets or exceeds desktop threshold', () => {
    setWindowWidth(DESKTOP_MIN_WIDTH)

    const { result } = renderHook(() => useBreakpoint())

    expect(result.current).toEqual({
      breakpoint: 'desktop',
      width: DESKTOP_MIN_WIDTH,
      isMobile: false,
      isTablet: false,
      isDesktop: true,
    })
  })

  it('updates breakpoint flags smoothly across resize transitions', () => {
    setWindowWidth(375)
    const { result } = renderHook(() => useBreakpoint())

    expect(result.current.breakpoint).toBe('mobile')
    expect(result.current.isMobile).toBe(true)

    act(() => {
      setWindowWidth(1024)
      window.dispatchEvent(new Event('resize'))
    })

    expect(result.current).toEqual({
      breakpoint: 'tablet',
      width: 1024,
      isMobile: false,
      isTablet: true,
      isDesktop: false,
    })

    act(() => {
      setWindowWidth(1440)
      window.dispatchEvent(new Event('resize'))
    })

    expect(result.current).toEqual({
      breakpoint: 'desktop',
      width: 1440,
      isMobile: false,
      isTablet: false,
      isDesktop: true,
    })

    act(() => {
      setWindowWidth(TABLET_MIN_WIDTH - 1)
      window.dispatchEvent(new Event('resize'))
    })

    expect(result.current).toEqual({
      breakpoint: 'mobile',
      width: TABLET_MIN_WIDTH - 1,
      isMobile: true,
      isTablet: false,
      isDesktop: false,
    })
  })

  it('removes the resize listener on unmount', () => {
    const removeEventListenerSpy = vi.spyOn(window, 'removeEventListener')
    const { unmount } = renderHook(() => useBreakpoint())

    unmount()

    expect(removeEventListenerSpy).toHaveBeenCalledWith(
      'resize',
      expect.any(Function),
    )
  })
})
