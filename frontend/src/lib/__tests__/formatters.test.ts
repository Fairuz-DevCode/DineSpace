import { describe, expect, it } from 'vitest'
import {
  BOOKING_POLICY,
  FREE_CANCEL_HOURS,
  HOLD_DURATION_MINUTES,
  LATE_CANCEL_FEE_PERCENT,
  MAX_RESCHEDULES,
  TABLE_DEPOSIT_AMOUNT,
} from '@/lib/constants'
import {
  formatBookingDateTime,
  formatCompactIDR,
  formatIDR,
  formatPhoneDisplay,
  normalizeWhatsapp,
} from '@/lib/formatters'

describe('formatters', () => {
  describe('formatIDR', () => {
    it('formats positive, zero, and negative Rupiah values with dot separators', () => {
      expect(formatIDR(50_000)).toBe('Rp 50.000')
      expect(formatIDR(185_000)).toBe('Rp 185.000')
      expect(formatIDR(24_200_000)).toBe('Rp 24.200.000')
      expect(formatIDR(0)).toBe('Rp 0')
      expect(formatIDR(-25_000)).toBe('-Rp 25.000')
    })
  })

  describe('formatCompactIDR', () => {
    it('formats millions (jt), billions (M), and thousands (rb) compactly', () => {
      expect(formatCompactIDR(24_200_000)).toBe('Rp 24,2 jt')
      expect(formatCompactIDR(2_000_000)).toBe('Rp 2 jt')
      expect(formatCompactIDR(1_500_000_000)).toBe('Rp 1,5 M')
      expect(formatCompactIDR(750_000)).toBe('Rp 750 rb')
      expect(formatCompactIDR(50_000)).toBe('Rp 50.000')
      expect(formatCompactIDR(-3_500_000)).toBe('-Rp 3,5 jt')
    })
  })

  describe('formatBookingDateTime', () => {
    it('formats ISO date and time range into "Thu, 17 Dec · 19:00–21:00"', () => {
      expect(formatBookingDateTime('2026-12-17', '19:00', '21:00')).toBe(
        'Thu, 17 Dec \u00b7 19:00\u201321:00',
      )
      expect(formatBookingDateTime('2026-12-17', '19:00')).toBe(
        'Thu, 17 Dec \u00b7 19:00',
      )
    })
  })

  describe('WhatsApp normalization & phone display', () => {
    it('normalizes local 08xx, 628xx, and formatted +62 inputs to E.164', () => {
      expect(normalizeWhatsapp('0812-3456-7890')).toBe('+6281234567890')
      expect(normalizeWhatsapp('62 812 3456 7890')).toBe('+6281234567890')
      expect(normalizeWhatsapp('+6281234567890')).toBe('+6281234567890')
      expect(normalizeWhatsapp('81234567890')).toBe('+6281234567890')
      expect(normalizeWhatsapp('')).toBe('')
    })

    it('formats phone numbers for display cleanly', () => {
      expect(formatPhoneDisplay('+6281234567890')).toBe('+62 812-3456-7890')
      expect(formatPhoneDisplay('08123456789')).toBe('+62 812-3456-789')
      expect(formatPhoneDisplay('')).toBe('')
    })
  })

  describe('DG-2 locked policy constants', () => {
    it('locks hold duration, free cancellation, fee percent, deposit, and reschedule cap', () => {
      expect(TABLE_DEPOSIT_AMOUNT).toBe(50_000)
      expect(HOLD_DURATION_MINUTES).toBe(15)
      expect(FREE_CANCEL_HOURS).toBe(24)
      expect(LATE_CANCEL_FEE_PERCENT).toBe(50)
      expect(MAX_RESCHEDULES).toBe(1)
      expect(BOOKING_POLICY.holdDurationMinutes).toBe(15)
    })
  })
})
