import {
  OpenApiGeneratorV3,
  OpenAPIRegistry,
} from '@asteasolutions/zod-to-openapi'
import { describe, expect, it } from 'vitest'
import { z } from 'zod'
import {
  AuthSessionResponseSchema,
  AuthUserSchema,
  CustomerLoginRequestSchema,
  CustomerRegisterRequestSchema,
  LogoutResponseSchema,
  ResetPasswordWithOtpRequestSchema,
  SendOtpRequestSchema,
  SendOtpResponseSchema,
  StaffLoginRequestSchema,
  VerifyOtpRequestSchema,
  VerifyOtpResponseSchema,
} from '@/schemas/auth.schema'
import {
  ApiErrorSchema,
  AppConfigDataSchema,
  AppConfigResponseSchema,
  DietaryTagEnum,
  FeatureFlagsSchema,
  PaginationLinksSchema,
  PaginationMetaSchema,
  PaymentStatusEnum,
  createApiResponseSchema,
  createPaginatedResponseSchema,
} from '@/schemas/common.schema'

describe('common.schema', () => {
  it('validates GET /api/v1/config payload (AppConfigResponseSchema & FeatureFlagsSchema)', () => {
    const validPayload = {
      status: 'success',
      message: 'Config retrieved successfully',
      data: {
        features: {
          whatsapp_otp: false,
          waitlist: false,
          shift_crud: false,
          table_coordinate_crud: false,
        },
      },
    }

    expect(AppConfigResponseSchema.parse(validPayload)).toEqual(validPayload)

    expect(
      AppConfigResponseSchema.safeParse({
        status: 'success',
        data: {
          features: {
            whatsapp_otp: 'false',
            waitlist: false,
            shift_crud: false,
            table_coordinate_crud: false,
          },
        },
      }).success,
    ).toBe(false)

    expect(
      AppConfigResponseSchema.safeParse({
        status: 'success',
        data: {
          features: {
            whatsapp_otp: false,
            waitlist: false,
          },
        },
      }).success,
    ).toBe(false)
  })

  it('parses ApiErrorSchema and defensively normalizes empty array errors [] to {}', () => {
    const withValidationErrors = ApiErrorSchema.parse({
      status: 'error',
      error_code: 'VALIDATION_ERROR',
      message: 'Validation failed',
      errors: {
        email: ['The email field is required.'],
      },
    })
    expect(withValidationErrors.errors).toEqual({
      email: ['The email field is required.'],
    })

    const withLegacyArray = ApiErrorSchema.parse({
      status: 'error',
      error_code: 'UNAUTHORIZED',
      message: 'Unauthenticated.',
      errors: [],
    })
    expect(withLegacyArray.errors).toEqual({})

    const withoutErrorsField = ApiErrorSchema.parse({
      status: 'error',
      error_code: 'INTERNAL_ERROR',
      message: 'Server error',
    })
    expect(withoutErrorsField.errors).toEqual({})
  })

  it('validates PaginationMeta, PaginationLinks, createPaginatedResponseSchema, and shared enums', () => {
    const paginatedSchema = createPaginatedResponseSchema(
      z.object({ id: z.string() }),
    )
    const parsed = paginatedSchema.parse({
      status: 'success',
      message: 'Data retrieved successfully',
      data: [{ id: 'item-1' }],
      meta: {
        current_page: 1,
        last_page: 1,
        per_page: 15,
        total: 1,
        from: 1,
        to: 1,
      },
      links: {
        first: '/api/v1/items?page=1',
        last: '/api/v1/items?page=1',
        prev: null,
        next: null,
      },
    })

    expect(parsed.data).toHaveLength(1)
    expect(parsed.links.prev).toBeNull()

    expect(PaymentStatusEnum.parse('paid')).toBe('paid')
    expect(PaymentStatusEnum.safeParse('unknown').success).toBe(false)
    expect(DietaryTagEnum.parse('no_peanuts')).toBe('no_peanuts')
    expect(DietaryTagEnum.safeParse('No Peanuts').success).toBe(false)
  })
})

describe('auth.schema', () => {
  it('validates StaffLoginRequest and CustomerLoginRequest (email or WhatsApp identifier)', () => {
    expect(
      StaffLoginRequestSchema.parse({
        email: 'staff@dinebook.id',
        password: 'password123',
      }),
    ).toEqual({
      email: 'staff@dinebook.id',
      password: 'password123',
    })

    expect(
      StaffLoginRequestSchema.safeParse({
        email: 'not-an-email',
        password: 'password123',
      }).success,
    ).toBe(false)

    expect(
      CustomerLoginRequestSchema.parse({
        identifier: '+6281234567890',
        password: 'password123',
      }).identifier,
    ).toBe('+6281234567890')

    expect(
      CustomerLoginRequestSchema.safeParse({
        identifier: 'ab',
        password: 'short',
      }).success,
    ).toBe(false)
  })

  it('validates CustomerRegisterRequest WhatsApp format without requiring password_confirmation', () => {
    const valid = CustomerRegisterRequestSchema.parse({
      name: 'Raka Pratama',
      whatsapp_number: '+6281234567890',
      email: 'raka@example.com',
      password: 'password123',
    })
    expect(valid.whatsapp_number).toBe('+6281234567890')

    expect(
      CustomerRegisterRequestSchema.safeParse({
        name: 'Raka Pratama',
        whatsapp_number: '081234567890',
        email: 'raka@example.com',
        password: 'password123',
      }).success,
    ).toBe(true)

    for (const invalidWa of [
      '12345',
      '+62-812-abc',
      '08123456789012345678',
      '',
    ]) {
      expect(
        CustomerRegisterRequestSchema.safeParse({
          name: 'Raka Pratama',
          whatsapp_number: invalidWa,
          email: 'raka@example.com',
          password: 'password123',
        }).success,
      ).toBe(false)
    }
  })

  it('validates 6-digit OTP send, verify, and response contracts (DG-3 Option A)', () => {
    expect(
      SendOtpRequestSchema.parse({
        identifier: 'raka@example.com',
        purpose: 'reset_password',
      }),
    ).toEqual({
      identifier: 'raka@example.com',
      purpose: 'reset_password',
    })

    expect(
      SendOtpResponseSchema.parse({
        delivery_channel: 'email',
      }),
    ).toEqual({
      delivery_channel: 'email',
      ttl_seconds: 300,
      resend_after_seconds: 45,
    })

    expect(
      VerifyOtpRequestSchema.parse({
        identifier: '+6281234567890',
        otp_code: '482910',
        purpose: 'verify_phone',
      }).otp_code,
    ).toBe('482910')

    for (const invalidOtp of ['12345', '1234567', '12ab56', '      ', '']) {
      expect(
        VerifyOtpRequestSchema.safeParse({
          identifier: 'raka@example.com',
          otp_code: invalidOtp,
          purpose: 'reset_password',
        }).success,
      ).toBe(false)
    }

    expect(
      VerifyOtpResponseSchema.parse({
        verified: true,
        reset_token: 'rst_tok_123456',
      }),
    ).toEqual({
      verified: true,
      reset_token: 'rst_tok_123456',
    })
  })

  it('validates ResetPasswordWithOtpRequest password confirmation match', () => {
    expect(
      ResetPasswordWithOtpRequestSchema.parse({
        reset_token: 'rst_tok_123456',
        password: 'newpassword123',
        password_confirmation: 'newpassword123',
      }).reset_token,
    ).toBe('rst_tok_123456')

    const mismatch = ResetPasswordWithOtpRequestSchema.safeParse({
      reset_token: 'rst_tok_123456',
      password: 'newpassword123',
      password_confirmation: 'differentpassword',
    })

    expect(mismatch.success).toBe(false)
    if (!mismatch.success) {
      expect(mismatch.error.issues[0]?.message).toBe('Passwords do not match')
      expect(mismatch.error.issues[0]?.path).toEqual(['password_confirmation'])
    }
  })

  it('parses AuthUser, AuthSessionResponse (with defaults), and LogoutResponse', () => {
    const staffSession = AuthSessionResponseSchema.parse({
      token: 'sanctum-token-abc',
      expires_in: 3600,
      user: {
        id: 14,
        name: 'Siti Rahma',
        email: 'siti@dinebook.id',
        whatsapp_number: '+6281299988877',
        avatar_url: 'https://cdn.dinebook.id/avatars/stf-014.webp',
        role: 'staff',
        staff_code: 'STF-014',
        assigned_branch_id: 'senopati',
        current_shift: 'Dinner \u00b7 17\u201323',
      },
    })

    expect(staffSession.type).toBe('Bearer')
    expect(staffSession.user.staff_code).toBe('STF-014')

    const minimalCustomer = AuthUserSchema.parse({
      id: 99,
      name: 'Budi Santoso',
      email: 'budi@example.com',
    })
    expect(minimalCustomer.role).toBe('customer')

    const logout = LogoutResponseSchema.parse({
      status: 'success',
      message: 'Logged out successfully',
      data: null,
    })
    expect(logout.data).toBeNull()

    const wrappedUser = createApiResponseSchema(AuthUserSchema).parse({
      status: 'success',
      data: minimalCustomer,
    })
    expect(wrappedUser.data.id).toBe(99)
  })

  it('registers all named common and auth schemas into OpenAPI 3.0.3 without error (DG-6)', () => {
    const registry = new OpenAPIRegistry()

    registry.register('PaymentStatus', PaymentStatusEnum)
    registry.register('DietaryTag', DietaryTagEnum)
    registry.register('PaginationMeta', PaginationMetaSchema)
    registry.register('PaginationLinks', PaginationLinksSchema)
    registry.register('ApiError', ApiErrorSchema)
    registry.register('FeatureFlags', FeatureFlagsSchema)
    registry.register('AppConfigData', AppConfigDataSchema)
    registry.register('AppConfigResponse', AppConfigResponseSchema)
    registry.register('StaffLoginRequest', StaffLoginRequestSchema)
    registry.register('CustomerLoginRequest', CustomerLoginRequestSchema)
    registry.register('CustomerRegisterRequest', CustomerRegisterRequestSchema)
    registry.register('SendOtpRequest', SendOtpRequestSchema)
    registry.register('SendOtpResponse', SendOtpResponseSchema)
    registry.register('VerifyOtpRequest', VerifyOtpRequestSchema)
    registry.register('VerifyOtpResponse', VerifyOtpResponseSchema)
    registry.register(
      'ResetPasswordWithOtpRequest',
      ResetPasswordWithOtpRequestSchema,
    )
    registry.register('AuthUser', AuthUserSchema)
    registry.register('AuthSessionResponse', AuthSessionResponseSchema)
    registry.register('LogoutResponse', LogoutResponseSchema)

    const generator = new OpenApiGeneratorV3(registry.definitions)
    const doc = generator.generateDocument({
      openapi: '3.0.3',
      info: { title: 'Dine Space API Test', version: '1.0.0' },
    })

    const schemaNames = Object.keys(doc.components?.schemas ?? {})
    expect(schemaNames).toEqual(
      expect.arrayContaining([
        'PaymentStatus',
        'DietaryTag',
        'PaginationMeta',
        'PaginationLinks',
        'ApiError',
        'FeatureFlags',
        'AppConfigData',
        'AppConfigResponse',
        'StaffLoginRequest',
        'CustomerLoginRequest',
        'CustomerRegisterRequest',
        'SendOtpRequest',
        'SendOtpResponse',
        'VerifyOtpRequest',
        'VerifyOtpResponse',
        'ResetPasswordWithOtpRequest',
        'AuthUser',
        'AuthSessionResponse',
        'LogoutResponse',
      ]),
    )
  })
})
