/**
 * Locked Policy & Domain Constants — Dine Space (DineBook)
 *
 * Decision Gate DG-2 (Locked by Owner / PRD ADR-0002):
 * - Temporary table hold: 15 minutes
 * - Free cancellation: >= 24 hours before booking (< 24h incurs 50% fee)
 * - Reschedule: >= 24 hours before booking, maximum 1x per reservation
 * - Table deposit: Rp 50.000 (waived when pre-ordering menu items)
 */

export const DEFAULT_BRANCH_ID = 'senopati' as const

export const TABLE_DEPOSIT_AMOUNT = 50_000
export const HOLD_DURATION_MINUTES = 15
export const HOLD_DURATION_SECONDS = HOLD_DURATION_MINUTES * 60
export const FREE_CANCEL_HOURS = 24
export const LATE_CANCEL_FEE_PERCENT = 50
export const MAX_RESCHEDULES = 1
export const RESCHEDULE_MIN_HOURS_BEFORE = 24
export const FLOOR_MAP_POLL_INTERVAL_MS = 10_000

export const OTP_LENGTH = 6
export const OTP_TTL_SECONDS = 300
export const OTP_RESEND_SECONDS = 45

export const BOOKING_POLICY = {
  tableDepositAmount: TABLE_DEPOSIT_AMOUNT,
  holdDurationMinutes: HOLD_DURATION_MINUTES,
  freeCancelHours: FREE_CANCEL_HOURS,
  lateCancelFeePercent: LATE_CANCEL_FEE_PERCENT,
  maxReschedules: MAX_RESCHEDULES,
  rescheduleMinHoursBefore: RESCHEDULE_MIN_HOURS_BEFORE,
} as const
