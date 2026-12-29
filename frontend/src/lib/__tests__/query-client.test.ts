import { renderHook, waitFor } from '@testing-library/react'
import {
  QueryClientProvider,
  useMutation,
  useQuery,
} from '@tanstack/react-query'
import { createElement, type ReactNode } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ApiClientError } from '@/lib/api-client'
import {
  ADMIN_AUTH_STORAGE_KEYS,
  ADMIN_LOGIN_EXPIRED_URL,
  DEFAULT_GC_TIME_MS,
  DEFAULT_STALE_TIME_MS,
  createQueryClient,
  handleGlobalQueryError,
  isNetworkError,
  registerAdminSessionHandler,
  shouldRetryQuery,
} from '@/lib/query-client'

describe('query-client retry policy', () => {
  it('never retries non-retryable client HTTP statuses (400, 401, 403, 404, 422)', () => {
    for (const status of [400, 401, 403, 404, 422]) {
      expect(shouldRetryQuery(0, { httpStatus: status })).toBe(false)
      expect(shouldRetryQuery(0, { status })).toBe(false)
      expect(shouldRetryQuery(0, { response: { status } })).toBe(false)
    }
  })

  it('retries 5xx server errors up to 2 times then stops', () => {
    const serverError = { httpStatus: 503 }
    expect(shouldRetryQuery(0, serverError)).toBe(true)
    expect(shouldRetryQuery(1, serverError)).toBe(true)
    expect(shouldRetryQuery(2, serverError)).toBe(false)
  })

  it('retries network failures up to 2 times then stops', () => {
    const networkFailure = new TypeError('Failed to fetch')
    expect(shouldRetryQuery(0, networkFailure)).toBe(true)
    expect(shouldRetryQuery(1, networkFailure)).toBe(true)
    expect(shouldRetryQuery(2, networkFailure)).toBe(false)
  })

  it('retries ApiClientError network failures with httpStatus 0 up to 2 times then stops', () => {
    const apiNetworkError = new ApiClientError({
      message: 'Failed to fetch',
      httpStatus: 0,
      errorCode: 'NETWORK_ERROR',
      isNetworkError: true,
    })

    expect(shouldRetryQuery(0, apiNetworkError)).toBe(true)
    expect(shouldRetryQuery(1, apiNetworkError)).toBe(true)
    expect(shouldRetryQuery(2, apiNetworkError)).toBe(false)
  })

  it('configures default staleTime (30s) and gcTime (5m)', () => {
    const client = createQueryClient()
    const defaults = client.getDefaultOptions()
    expect(defaults.queries?.staleTime).toBe(DEFAULT_STALE_TIME_MS)
    expect(defaults.queries?.gcTime).toBe(DEFAULT_GC_TIME_MS)
    expect(defaults.mutations?.retry).toBe(false)
  })
})

describe('query-client global error handling', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    registerAdminSessionHandler(null)
    window.history.pushState({}, '', '/')
    window.localStorage.clear()
    window.sessionStorage.clear()
  })

  it('clears admin session and redirects to /admin/login?reason=expired on admin 401', () => {
    window.history.pushState({}, '', '/admin/bookings')
    window.localStorage.setItem(ADMIN_AUTH_STORAGE_KEYS[0], 'secret-token')
    const clearSession = vi.fn()
    const redirect = vi.fn()
    registerAdminSessionHandler({ clearSession, redirect })

    handleGlobalQueryError(
      { httpStatus: 401, portal: 'admin' },
      { isOnline: () => true },
    )

    expect(clearSession).toHaveBeenCalledTimes(1)
    expect(redirect).toHaveBeenCalledWith(ADMIN_LOGIN_EXPIRED_URL)
    expect(window.localStorage.getItem(ADMIN_AUTH_STORAGE_KEYS[0])).toBeNull()
  })

  it('does not invoke registered redirect when already on /admin/login', () => {
    window.history.pushState({}, '', '/admin/login')
    window.localStorage.setItem(ADMIN_AUTH_STORAGE_KEYS[0], 'secret-token')
    const clearSession = vi.fn()
    const redirect = vi.fn()
    registerAdminSessionHandler({ clearSession, redirect })

    handleGlobalQueryError(
      { httpStatus: 401, portal: 'admin' },
      { isOnline: () => true },
    )

    expect(clearSession).toHaveBeenCalledTimes(1)
    expect(redirect).not.toHaveBeenCalled()
    expect(window.localStorage.getItem(ADMIN_AUTH_STORAGE_KEYS[0])).toBeNull()
  })

  it('resets registered admin session handlers when passed null', () => {
    window.history.pushState({}, '', '/admin/bookings')
    const clearSession = vi.fn()
    const redirect = vi.fn()
    registerAdminSessionHandler({ clearSession, redirect })
    registerAdminSessionHandler(null)

    handleGlobalQueryError(
      { httpStatus: 401, portal: 'admin' },
      { isOnline: () => true },
    )

    expect(clearSession).not.toHaveBeenCalled()
    expect(redirect).not.toHaveBeenCalled()
  })

  it('does not trigger admin redirect on client portal 401', () => {
    const onAdminSessionExpired = vi.fn()

    handleGlobalQueryError(
      { httpStatus: 401, portal: 'client' },
      {
        isOnline: () => true,
        onAdminSessionExpired,
      },
    )

    expect(onAdminSessionExpired).not.toHaveBeenCalled()
  })

  it('tags offline and fetch failures as NETWORK_ERROR for ErrorState E7/AE4', () => {
    const onNetworkError = vi.fn()
    const error = new TypeError('Failed to fetch')

    handleGlobalQueryError(error, {
      isOnline: () => false,
      onNetworkError,
    })

    expect(isNetworkError(error, () => true)).toBe(true)
    expect(onNetworkError).toHaveBeenCalledTimes(1)
    expect(onNetworkError.mock.calls[0]?.[0]).toMatchObject({
      errorCode: 'NETWORK_ERROR',
      code: 'NETWORK_ERROR',
      isNetworkError: true,
    })
  })

  it('wires QueryCache and MutationCache error callbacks inside QueryClientProvider', async () => {
    const onAdminSessionExpired = vi.fn()
    const onNetworkError = vi.fn()

    const client = createQueryClient({
      isOnline: () => true,
      onAdminSessionExpired,
      onNetworkError,
    })

    const wrapper = ({ children }: { children: ReactNode }) =>
      createElement(QueryClientProvider, { client }, children)

    const { result: queryResult } = renderHook(
      () =>
        useQuery({
          queryKey: ['admin-bookings-401'],
          queryFn: async () => {
            const err = Object.assign(new Error('Unauthorized'), {
              httpStatus: 401,
              portal: 'admin' as const,
            })
            throw err
          },
        }),
      { wrapper },
    )

    await waitFor(() => {
      expect(queryResult.current.isError).toBe(true)
    })
    expect(onAdminSessionExpired).toHaveBeenCalledTimes(1)

    const { result: mutationResult } = renderHook(
      () =>
        useMutation({
          mutationFn: async () => {
            throw new TypeError('Failed to fetch')
          },
        }),
      { wrapper },
    )

    mutationResult.current.mutate()

    await waitFor(() => {
      expect(mutationResult.current.isError).toBe(true)
    })
    expect(onNetworkError).toHaveBeenCalledTimes(1)
  })
})
