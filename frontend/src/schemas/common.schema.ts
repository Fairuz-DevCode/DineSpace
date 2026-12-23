import { extendZodWithOpenApi } from '@asteasolutions/zod-to-openapi'
import { z } from 'zod'

extendZodWithOpenApi(z)

export { extendZodWithOpenApi }

// Shared cross-domain enums (prevents circular imports between reservation, payment, and profile schemas)
export const PaymentStatusEnum = z
  .enum(['pending', 'paid', 'expired', 'cancelled', 'refunded'])
  .openapi('PaymentStatus')

export const DietaryTagEnum = z
  .enum([
    'halal',
    'no_garlic',
    'less_spicy',
    'birthday',
    'no_peanuts',
    'baby_chair',
    'vegetarian',
    'gluten_free',
    'dairy_free',
    'no_seafood',
  ])
  .openapi('DietaryTag')

export const PaginationMetaSchema = z
  .object({
    current_page: z.number().int(),
    last_page: z.number().int(),
    per_page: z.number().int(),
    total: z.number().int(),
    from: z.number().int().nullable(),
    to: z.number().int().nullable(),
  })
  .openapi('PaginationMeta')

// 100% aligned with Laravel ApiResponse::paginated()
export const PaginationLinksSchema = z
  .object({
    first: z.string().nullable(),
    last: z.string().nullable(),
    prev: z.string().nullable(),
    next: z.string().nullable(),
  })
  .openapi('PaginationLinks')

// Backend casts empty errors [] -> new \stdClass() so JSON returns {}.
// Frontend defensively normalizes legacy empty array [] -> {}.
export const ApiErrorSchema = z
  .object({
    status: z.literal('error'),
    error_code: z.string(),
    message: z.string(),
    errors: z.preprocess(
      (val) => (Array.isArray(val) && val.length === 0 ? {} : val),
      z.record(z.string(), z.array(z.string())).optional().default({}),
    ),
  })
  .openapi('ApiError')

export const createApiResponseSchema = <T extends z.ZodTypeAny>(
  dataSchema: T,
) =>
  z.object({
    status: z.literal('success'),
    message: z.string().optional(),
    data: dataSchema,
  })

export const createPaginatedResponseSchema = <T extends z.ZodTypeAny>(
  itemSchema: T,
) =>
  z.object({
    status: z.literal('success'),
    message: z.string().optional(),
    data: z.array(itemSchema),
    meta: PaginationMetaSchema,
    links: PaginationLinksSchema,
  })

// [EXISTING BE] GET /api/v1/config (public, no auth:sanctum, throttle:api)
export const FeatureFlagsSchema = z
  .object({
    whatsapp_otp: z.boolean(),
    waitlist: z.boolean(),
    shift_crud: z.boolean(),
    table_coordinate_crud: z.boolean(),
  })
  .openapi('FeatureFlags')

export const AppConfigDataSchema = z
  .object({
    features: FeatureFlagsSchema,
  })
  .openapi('AppConfigData')

export const AppConfigResponseSchema =
  createApiResponseSchema(AppConfigDataSchema).openapi('AppConfigResponse')

export type PaymentStatus = z.infer<typeof PaymentStatusEnum>
export type DietaryTag = z.infer<typeof DietaryTagEnum>
export type PaginationMeta = z.infer<typeof PaginationMetaSchema>
export type PaginationLinks = z.infer<typeof PaginationLinksSchema>
export type ApiError = z.infer<typeof ApiErrorSchema>
export type FeatureFlags = z.infer<typeof FeatureFlagsSchema>
export type AppConfigData = z.infer<typeof AppConfigDataSchema>
export type AppConfigResponse = z.infer<typeof AppConfigResponseSchema>
