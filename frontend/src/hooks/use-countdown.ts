import { useEffect, useRef, useState } from 'react'

export interface UseCountdownOptions {
  urgentThresholdSeconds?: number
  onExpire?: () => void
}

export interface UseCountdownResult {
  remainingSeconds: number
  formattedMmSs: string
  isExpired: boolean
  isUrgent: boolean
}

const DEFAULT_URGENT_THRESHOLD_SECONDS = 120

function parseExpiresAtMs(
  expiresAtIso: string | Date | null | undefined,
): number | null {
  if (!expiresAtIso) {
    return null
  }
  const ms =
    expiresAtIso instanceof Date
      ? expiresAtIso.getTime()
      : Date.parse(expiresAtIso)
  return Number.isNaN(ms) ? null : ms
}

function computeRemainingSeconds(
  expiresAtMs: number | null,
  nowMs: number,
): number {
  if (expiresAtMs === null) {
    return 0
  }
  const diffMs = expiresAtMs - nowMs
  if (diffMs <= 0) {
    return 0
  }
  return Math.ceil(diffMs / 1000)
}

export function formatSecondsMmSs(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds))
  const minutes = Math.floor(clamped / 60)
  const seconds = clamped % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

export function useCountdown(
  expiresAtIso: string | Date | null | undefined,
  options: UseCountdownOptions = {},
): UseCountdownResult {
  const {
    urgentThresholdSeconds = DEFAULT_URGENT_THRESHOLD_SECONDS,
    onExpire,
  } = options

  const expiresAtMs = parseExpiresAtMs(expiresAtIso)
  const [nowMs, setNowMs] = useState<number>(() => Date.now())

  const onExpireRef = useRef(onExpire)
  const expiredForTargetRef = useRef<number | null>(null)

  useEffect(() => {
    onExpireRef.current = onExpire
  }, [onExpire])

  const remainingSeconds = computeRemainingSeconds(expiresAtMs, nowMs)
  const isExpired = remainingSeconds <= 0

  useEffect(() => {
    if (expiresAtMs === null) {
      return
    }

    if (isExpired) {
      if (expiredForTargetRef.current !== expiresAtMs) {
        expiredForTargetRef.current = expiresAtMs
        onExpireRef.current?.()
      }
      return
    }

    const intervalId = window.setInterval(() => {
      const current = Date.now()
      setNowMs(current)
      if (computeRemainingSeconds(expiresAtMs, current) <= 0) {
        window.clearInterval(intervalId)
        if (expiredForTargetRef.current !== expiresAtMs) {
          expiredForTargetRef.current = expiresAtMs
          onExpireRef.current?.()
        }
      }
    }, 1000)

    return () => {
      window.clearInterval(intervalId)
    }
  }, [expiresAtMs, isExpired])

  const isUrgent = !isExpired && remainingSeconds <= urgentThresholdSeconds

  return {
    remainingSeconds,
    formattedMmSs: formatSecondsMmSs(remainingSeconds),
    isExpired,
    isUrgent,
  }
}
