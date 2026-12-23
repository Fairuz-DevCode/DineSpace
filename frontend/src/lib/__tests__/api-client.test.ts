import type { UseFormSetError } from 'react-hook-form'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { z } from 'zod'
import {
  API_BASE_URL,
  ApiClientError,
  PORTAL_TOKEN_STORAGE_KEYS,
  apiRequest,
  apiRequestPaginated,
  applyApiErrorsToForm,
  clearMockHandlers,
  registerMockHandler,
  setAuthTokenProvider,
} from '@/lib/api-client'

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

describe('api-client', () => {
  beforeEach(() => {
    clearMockHandlers()
    setAuthTokenProvider('client', null)
    setAuthTokenProvider('admin', null)
    window.localStorage.clear()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('prefixes /api/v1, injects portal-isolated Bearer token, and unwraps ApiResponse success envelope', async () => {
    window.localStorage.setItem(PORTAL_TOKEN_STORAGE_KEYS.client, 'client-jwt')
    window.localStorage.setItem(PORTAL_TOKEN_STORAGE_KEYS.admin, 'admin-jwt')

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      jsonResponse({
        status: 'success',
        message: 'OK',
        data: { id: 'senopati', name: 'DineBook Senopati' },
      }),
    )

    const schema = z.object({ id: z.string(), name: z.string() })
    const result = await apiRequest('/branches/senopati', {
      portal: 'admin',
      schema,
      useMock: false,
    })

    expect(result).toEqual({ id: 'senopati', name: 'DineBook Senopati' })
    expect(fetchSpy).toHaveBeenCalledTimes(1)

    const [url, init] = fetchSpy.mock.calls[0]!
    expect(url).toBe(`${API_BASE_URL}/branches/senopati`)
    expect((init?.headers as Record<string, string>).Authorization).toBe(
      'Bearer admin-jwt',
    )
    expect((init?.headers as Record<string, string>).Accept).toBe(
      'application/json',
    )
  })

  it('injects X-Guest-Access-Token header for guest self-service endpoints', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      jsonResponse({
        status: 'success',
        message: 'Found',
        data: { booking_code: 'DB-2026-8412' },
      }),
    )

    const result = await apiRequest<{ booking_code: string }>(
      '/reservations/DB-2026-8412',
      {
        guestAccessToken: 'guest-token-1234567890',
        useMock: false,
      },
    )

    expect(result.booking_code).toBe('DB-2026-8412')
    const [, init] = fetchSpy.mock.calls[0]!
    expect(
      (init?.headers as Record<string, string>)['X-Guest-Access-Token'],
    ).toBe('guest-token-1234567890')
  })

  it('handles logout success envelope returning data: null', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      jsonResponse({
        status: 'success',
        message: 'Logged out',
        data: null,
      }),
    )

    const result = await apiRequest<null>('/auth/logout', {
      method: 'POST',
      useMock: false,
    })

    expect(result).toBeNull()
  })

  it('parses paginated ApiResponse with meta and links', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      jsonResponse({
        status: 'success',
        message: 'Data retrieved successfully',
        data: [{ id: '1', name: 'Wagyu Don' }],
        meta: {
          current_page: 1,
          last_page: 3,
          per_page: 10,
          total: 25,
          from: 1,
          to: 10,
        },
        links: {
          first: '/api/v1/menu?page=1',
          last: '/api/v1/menu?page=3',
          prev: null,
          next: '/api/v1/menu?page=2',
        },
      }),
    )

    const result = await apiRequestPaginated('/menu', {
      query: { branch_id: 'senopati', page: 1 },
      itemSchema: z.object({ id: z.string(), name: z.string() }),
      useMock: false,
    })

    expect(result.data).toEqual([{ id: '1', name: 'Wagyu Don' }])
    expect(result.meta.total).toBe(25)
    expect(result.links.next).toBe('/api/v1/menu?page=2')
    expect(result.links.prev).toBeNull()
  })

  it('maps Laravel 422 validation errors into ApiClientError and applies them to react-hook-form setError', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      jsonResponse(
        {
          status: 'error',
          error_code: 'VALIDATION_ERROR',
          message: 'The given data was invalid.',
          errors: {
            email: ['The email has already been taken.'],
            whatsapp_number: ['Invalid WhatsApp number format.'],
          },
        },
        422,
      ),
    )

    let caughtError: unknown
    try {
      await apiRequest('/auth/register', {
        method: 'POST',
        body: { email: 'taken@example.com' },
        useMock: false,
      })
    } catch (error) {
      caughtError = error
    }

    expect(caughtError).toBeInstanceOf(ApiClientError)
    const apiErr = caughtError as ApiClientError
    expect(apiErr.httpStatus).toBe(422)
    expect(apiErr.errorCode).toBe('VALIDATION_ERROR')
    expect(apiErr.fieldErrors).toEqual({
      email: ['The email has already been taken.'],
      whatsapp_number: ['Invalid WhatsApp number format.'],
    })

    type RegisterForm = { email: string; whatsapp_number: string }
    const setError = vi.fn() as unknown as UseFormSetError<RegisterForm>
    const applied = applyApiErrorsToForm<RegisterForm>(apiErr, setError)

    expect(applied).toBe(true)
    expect(setError).toHaveBeenCalledWith('email', {
      type: 'server',
      message: 'The email has already been taken.',
    })
    expect(setError).toHaveBeenCalledWith('whatsapp_number', {
      type: 'server',
      message: 'Invalid WhatsApp number format.',
    })
  })

  it('defensively normalizes legacy empty array errors [] into {}', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      jsonResponse(
        {
          status: 'error',
          error_code: 'UNAUTHORIZED',
          message: 'Unauthenticated.',
          errors: [],
        },
        401,
      ),
    )

    await expect(
      apiRequest('/admin/bookings', { portal: 'admin', useMock: false }),
    ).rejects.toMatchObject({
      httpStatus: 401,
      errorCode: 'UNAUTHORIZED',
      fieldErrors: {},
      portal: 'admin',
    })
  })

  it('dispatches registered mock handlers with path params and query when useMock is enabled', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch')

    registerMockHandler('GET', '/menu/:id', ({ params, searchParams }) => ({
      status: 'success',
      data: {
        id: params.id,
        branch_id: searchParams.get('branch_id'),
      },
    }))

    const result = await apiRequest<{ id: string; branch_id: string | null }>(
      '/menu/dish-42',
      {
        query: { branch_id: 'kemang' },
        useMock: true,
        mockLatencyMs: 0,
      },
    )

    expect(result).toEqual({ id: 'dish-42', branch_id: 'kemang' })
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('wraps fetch rejection into ApiClientError with NETWORK_ERROR', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(
      new TypeError('Failed to fetch'),
    )

    await expect(
      apiRequest('/config', { useMock: false }),
    ).rejects.toMatchObject({
      httpStatus: 0,
      errorCode: 'NETWORK_ERROR',
      isNetworkError: true,
    })
  })
})
