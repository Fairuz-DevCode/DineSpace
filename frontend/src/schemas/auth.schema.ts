import { extendZodWithOpenApi } from '@asteasolutions/zod-to-openapi'
import { z } from 'zod'
import { createApiResponseSchema } from './common.schema'

extendZodWithOpenApi(z)

// Locked DG-3 (Option A) & API v1 Auth Contract:
// - POST /api/v1/auth/logout -> { status: 'success', message, data: null }
// - POST /api/v1/auth/login & /register -> AuthSessionResponse (type: 'Bearer', expires_in, user)
// - POST /api/v1/auth/register does NOT require password_confirmation; requires whatsapp_number
// - GET  /api/v1/auth/me -> AuthUser (full snake_case profile & staff metadata)

export const StaffLoginRequestSchema = z
  .object({
    email: z.string().email(),
    password: z.string().min(8),
  })
  .openapi('StaffLoginRequest')

export const CustomerLoginRequestSchema = z
  .object({
    identifier: z.string().min(3), // Email or WhatsApp number (+62...)
    password: z.string().min(8),
  })
  .openapi('CustomerLoginRequest')

export const CustomerRegisterRequestSchema = z
  .object({
    name: z.string().min(2).max(100),
    whatsapp_number: z.string().regex(/^\+?[0-9]{9,15}$/),
    email: z.string().email(),
    password: z.string().min(8),
  })
  .openapi('CustomerRegisterRequest')

// [LOCKED DG-3 Option A] 6-digit OTP contract behind OtpDeliveryChannelInterface
// (Redis TTL 5 min, strict rate limit; v1 via Email Mailpit/SMTP, WhatsApp plug-in via .env)
export const SendOtpRequestSchema = z
  .object({
    identifier: z.string().min(3),
    purpose: z.enum(['reset_password', 'verify_phone']),
  })
  .openapi('SendOtpRequest')

export const SendOtpResponseSchema = z
  .object({
    delivery_channel: z.enum(['email', 'whatsapp']),
    ttl_seconds: z.number().int().positive().default(300),
    resend_after_seconds: z.number().int().nonnegative().default(45),
  })
  .openapi('SendOtpResponse')

export const VerifyOtpRequestSchema = z
  .object({
    identifier: z.string().min(3),
    otp_code: z
      .string()
      .length(6)
      .regex(/^\d{6}$/),
    purpose: z.enum(['reset_password', 'verify_phone']),
  })
  .openapi('VerifyOtpRequest')

export const VerifyOtpResponseSchema = z
  .object({
    verified: z.boolean(),
    reset_token: z.string().nullable().optional(),
  })
  .openapi('VerifyOtpResponse')

export const ResetPasswordWithOtpRequestSchema = z
  .object({
    reset_token: z.string().min(1),
    password: z.string().min(8),
    password_confirmation: z.string().min(8),
  })
  .refine((d) => d.password === d.password_confirmation, {
    message: 'Passwords do not match',
    path: ['password_confirmation'],
  })
  .openapi('ResetPasswordWithOtpRequest')

export const AuthUserSchema = z
  .object({
    id: z.number().int(),
    name: z.string(),
    email: z.string().email(),
    whatsapp_number: z.string().nullable().optional(),
    avatar_url: z.string().url().nullable().optional(),
    role: z.enum(['customer', 'host', 'staff', 'admin']).default('customer'),
    staff_code: z.string().nullable().optional(),
    assigned_branch_id: z.string().nullable().optional(),
    current_shift: z.string().nullable().optional(),
    membership_tier: z.string().nullable().optional(),
    email_verified_at: z.string().datetime().nullable().optional(),
  })
  .openapi('AuthUser')

export const AuthSessionResponseSchema = z
  .object({
    token: z.string(),
    type: z.literal('Bearer').default('Bearer'),
    expires_in: z.number().int().nullable().optional(),
    user: AuthUserSchema,
  })
  .openapi('AuthSessionResponse')

export const LogoutResponseSchema = createApiResponseSchema(z.null()).openapi(
  'LogoutResponse',
)

export type StaffLoginRequest = z.infer<typeof StaffLoginRequestSchema>
export type CustomerLoginRequest = z.infer<typeof CustomerLoginRequestSchema>
export type CustomerRegisterRequest = z.infer<
  typeof CustomerRegisterRequestSchema
>
export type SendOtpRequest = z.infer<typeof SendOtpRequestSchema>
export type SendOtpResponse = z.infer<typeof SendOtpResponseSchema>
export type VerifyOtpRequest = z.infer<typeof VerifyOtpRequestSchema>
export type VerifyOtpResponse = z.infer<typeof VerifyOtpResponseSchema>
export type ResetPasswordWithOtpRequest = z.infer<
  typeof ResetPasswordWithOtpRequestSchema
>
export type AuthUser = z.infer<typeof AuthUserSchema>
export type AuthSessionResponse = z.infer<typeof AuthSessionResponseSchema>
export type LogoutResponse = z.infer<typeof LogoutResponseSchema>
