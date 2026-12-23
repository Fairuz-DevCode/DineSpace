const ID_NUMBER_FORMATTER = new Intl.NumberFormat('id-ID', {
  maximumFractionDigits: 0,
})

const WEEKDAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const
const MONTH_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const

/**
 * Formats an integer Rupiah amount into "Rp 50.000".
 */
export function formatIDR(amount: number): string {
  if (!Number.isFinite(amount)) {
    return 'Rp 0'
  }
  const isNegative = amount < 0
  const formatted = ID_NUMBER_FORMATTER.format(Math.round(Math.abs(amount)))
  return isNegative ? `-Rp ${formatted}` : `Rp ${formatted}`
}

/**
 * Formats large Rupiah amounts compactly for dashboard KPIs (e.g. 24200000 -> "Rp 24,2 jt").
 */
export function formatCompactIDR(amount: number): string {
  if (!Number.isFinite(amount)) {
    return 'Rp 0'
  }

  const isNegative = amount < 0
  const abs = Math.abs(amount)
  const prefix = isNegative ? '-Rp ' : 'Rp '

  const formatDecimal = (value: number): string => {
    const rounded = Math.round(value * 10) / 10
    if (Number.isInteger(rounded)) {
      return String(rounded)
    }
    return rounded.toFixed(1).replace('.', ',')
  }

  if (abs >= 1_000_000_000) {
    return `${prefix}${formatDecimal(abs / 1_000_000_000)} M`
  }

  if (abs >= 1_000_000) {
    return `${prefix}${formatDecimal(abs / 1_000_000)} jt`
  }

  if (abs >= 100_000) {
    return `${prefix}${formatDecimal(abs / 1_000)} rb`
  }

  return formatIDR(amount)
}

/**
 * Formats booking date and time slot into "Thu, 17 Dec · 19:00–21:00".
 */
export function formatBookingDateTime(
  dateIso: string,
  startTime: string,
  endTime?: string,
): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateIso.trim())
  if (!match) {
    const timePart = endTime ? `${startTime}\u2013${endTime}` : startTime
    return `${dateIso} \u00b7 ${timePart}`
  }

  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const utcDate = new Date(Date.UTC(year, month - 1, day))

  const weekday = WEEKDAY_SHORT[utcDate.getUTCDay()] ?? ''
  const monthName = MONTH_SHORT[utcDate.getUTCMonth()] ?? ''
  const dayOfMonth = utcDate.getUTCDate()

  const timeRange = endTime ? `${startTime}\u2013${endTime}` : startTime
  return `${weekday}, ${dayOfMonth} ${monthName} \u00b7 ${timeRange}`
}

/**
 * Normalizes Indonesian or international WhatsApp numbers to E.164 format (+62...).
 */
export function normalizeWhatsapp(input: string): string {
  const trimmed = input.trim()
  if (!trimmed) {
    return ''
  }

  const hasLeadingPlus = trimmed.startsWith('+')
  const digits = trimmed.replace(/\D/g, '')
  if (!digits) {
    return ''
  }

  if (hasLeadingPlus) {
    return `+${digits}`
  }

  if (digits.startsWith('0')) {
    return `+62${digits.slice(1)}`
  }

  if (digits.startsWith('62')) {
    return `+${digits}`
  }

  if (digits.startsWith('8')) {
    return `+62${digits}`
  }

  return `+${digits}`
}

/**
 * Formats a phone/WhatsApp number for human-readable display (e.g. "+62 812-3456-7890").
 */
export function formatPhoneDisplay(input: string): string {
  const normalized = normalizeWhatsapp(input)
  if (!normalized) {
    return ''
  }

  if (normalized.startsWith('+62')) {
    const local = normalized.slice(3)
    if (local.length <= 3) {
      return `+62 ${local}`
    }
    if (local.length <= 7) {
      return `+62 ${local.slice(0, 3)}-${local.slice(3)}`
    }
    return `+62 ${local.slice(0, 3)}-${local.slice(3, 7)}-${local.slice(7)}`
  }

  return normalized
}
