import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { formatSecondsMmSs, useCountdown } from '@/hooks/use-countdown'

describe('useCountdown', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-17T12:00:00.000Z'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('formats 15-minute table hold countdown and ticks down every second', () => {
    const expiresAt = new Date('2026-12-17T12:15:00.000Z').toISOString()

    const { result } = renderHook(() => useCountdown(expiresAt))

    expect(result.current.remainingSeconds).toBe(900)
    expect(result.current.formattedMmSs).toBe('15:00')
    expect(result.current.isExpired).toBe(false)
    expect(result.current.isUrgent).toBe(false)

    act(() => {
      vi.advanceTimersByTime(1000)
    })

    expect(result.current.remainingSeconds).toBe(899)
    expect(result.current.formattedMmSs).toBe('14:59')
    expect(result.current.isUrgent).toBe(false)
  })

  it('flags isUrgent when remaining seconds fall within threshold and fires onExpire once at zero', () => {
    const onExpire = vi.fn()
    const expiresAt = new Date('2026-12-17T12:00:05.000Z').toISOString()

    const { result } = renderHook(() =>
      useCountdown(expiresAt, { urgentThresholdSeconds: 3, onExpire }),
    )

    expect(result.current.formattedMmSs).toBe('00:05')
    expect(result.current.isUrgent).toBe(false)

    act(() => {
      vi.advanceTimersByTime(2000)
    })

    expect(result.current.remainingSeconds).toBe(3)
    expect(result.current.formattedMmSs).toBe('00:03')
    expect(result.current.isUrgent).toBe(true)
    expect(onExpire).not.toHaveBeenCalled()

    act(() => {
      vi.advanceTimersByTime(3000)
    })

    expect(result.current.remainingSeconds).toBe(0)
    expect(result.current.formattedMmSs).toBe('00:00')
    expect(result.current.isExpired).toBe(true)
    expect(result.current.isUrgent).toBe(false)
    expect(onExpire).toHaveBeenCalledTimes(1)

    act(() => {
      vi.advanceTimersByTime(5000)
    })
    expect(onExpire).toHaveBeenCalledTimes(1)
  })

  it('handles already-expired and null timestamps cleanly', () => {
    const pastIso = new Date('2026-12-17T11:55:00.000Z').toISOString()
    const { result: pastResult } = renderHook(() => useCountdown(pastIso))

    expect(pastResult.current.remainingSeconds).toBe(0)
    expect(pastResult.current.formattedMmSs).toBe('00:00')
    expect(pastResult.current.isExpired).toBe(true)
    expect(pastResult.current.isUrgent).toBe(false)

    const { result: nullResult } = renderHook(() => useCountdown(null))
    expect(nullResult.current.isExpired).toBe(true)
    expect(nullResult.current.formattedMmSs).toBe('00:00')
    expect(formatSecondsMmSs(-10)).toBe('00:00')
  })
})
