import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'

export const NON_RETRYABLE_STATUS_CODES = new Set([400, 401, 403, 404, 422])
export const MAX_QUERY_RETRIES = 2
export const DEFAULT_STALE_TIME_MS = 30_000
export const DEFAULT_GC_TIME_MS = 5 * 60_000

export const ADMIN_LOGIN_EXPIRED_URL = '/admin/login?reason=expired'
export const ADMIN_AUTH_STORAGE_KEYS = [
  'dinebook-admin-token',
  'dinebook-admin-auth',
] as const

export interface HttpLikeError {
  httpStatus?: number
  status?: number
  errorCode?: string
  code?: string
  portal?: 'client' | 'admin'
  isNetworkError?: boolean
  response?: {
    status?: number
  }
}

export interface GlobalErrorHandlers {
  onAdminSessionExpired?: () => void
  onNetworkError?: (error: Error & HttpLikeError) => void
  isAdminContext?: (error: unknown) => boolean
  isOnline?: () => boolean
}

let registeredAdminSessionClearer: (() => void) | null = null
let registeredAdminRedirect: ((url: string) => void) | null = null
let registeredNetworkErrorListener:
  ((error: Error & HttpLikeError) => void) | null = null

export function registerAdminSessionHandler(
  handlers: {
    clearSession?: (() => void) | null
    redirect?: ((url: string) => void) | null
  } | null,
) {
  if (handlers === null) {
    registeredAdminSessionClearer = null
    registeredAdminRedirect = null
    return
  }
  if (handlers.clearSession !== undefined) {
    registeredAdminSessionClearer = handlers.clearSession
  }
  if (handlers.redirect !== undefined) {
    registeredAdminRedirect = handlers.redirect
  }
}

export function registerNetworkErrorListener(
  listener: ((error: Error & HttpLikeError) => void) | null,
) {
  registeredNetworkErrorListener = listener
}

export function getErrorHttpStatus(error: unknown): number | undefined {
  if (typeof error !== 'object' || error === null) {
    return undefined
  }
  const err = error as HttpLikeError
  if (typeof err.httpStatus === 'number') {
    return err.httpStatus
  }
  if (typeof err.status === 'number') {
    return err.status
  }
  if (typeof err.response?.status === 'number') {
    return err.response.status
  }
  return undefined
}

export function isNetworkError(
  error: unknown,
  isOnline: () => boolean = defaultIsOnline,
): boolean {
  if (!isOnline()) {
    return true
  }
  if (typeof error !== 'object' || error === null) {
    return false
  }
  const err = error as HttpLikeError & { name?: string; message?: string }
  if (
    err.errorCode === 'NETWORK_ERROR' ||
    err.code === 'NETWORK_ERROR' ||
    err.isNetworkError === true
  ) {
    return true
  }
  const status = getErrorHttpStatus(error)
  if (status !== undefined && status > 0) {
    return false
  }
  if (err instanceof TypeError) {
    return true
  }
  const message =
    typeof err.message === 'string' ? err.message.toLowerCase() : ''
  return (
    message.includes('failed to fetch') ||
    message.includes('networkerror') ||
    message.includes('network request failed') ||
    message.includes('load failed')
  )
}

export function markAsNetworkError(error: unknown): Error & HttpLikeError {
  const target: Error & HttpLikeError =
    error instanceof Error
      ? (error as Error & HttpLikeError)
      : (new Error(
          typeof error === 'string' ? error : 'Network connection unavailable',
        ) as Error & HttpLikeError)

  target.errorCode = 'NETWORK_ERROR'
  target.code = 'NETWORK_ERROR'
  target.isNetworkError = true
  return target
}

export function shouldRetryQuery(
  failureCount: number,
  error: unknown,
): boolean {
  if (failureCount >= MAX_QUERY_RETRIES) {
    return false
  }

  const status = getErrorHttpStatus(error)
  if (status !== undefined && status > 0) {
    if (NON_RETRYABLE_STATUS_CODES.has(status)) {
      return false
    }
    if (status >= 500) {
      return true
    }
    return false
  }

  return isNetworkError(error)
}

function defaultIsOnline(): boolean {
  if (typeof navigator === 'undefined') {
    return true
  }
  return navigator.onLine !== false
}

function defaultIsAdminContext(error: unknown): boolean {
  if (typeof error === 'object' && error !== null) {
    const portal = (error as HttpLikeError).portal
    if (portal === 'admin') {
      return true
    }
    if (portal === 'client') {
      return false
    }
  }
  if (typeof window !== 'undefined' && window.location) {
    return window.location.pathname.startsWith('/admin')
  }
  return false
}

function defaultClearAdminSession() {
  if (registeredAdminSessionClearer) {
    registeredAdminSessionClearer()
  }
  if (typeof window === 'undefined') {
    return
  }
  for (const key of ADMIN_AUTH_STORAGE_KEYS) {
    try {
      window.localStorage.removeItem(key)
    } catch {
      // Ignore storage access errors
    }
    try {
      window.sessionStorage.removeItem(key)
    } catch {
      // Ignore storage access errors
    }
  }
}

function defaultRedirectToAdminLogin() {
  if (
    typeof window !== 'undefined' &&
    window.location?.pathname === '/admin/login'
  ) {
    return
  }
  if (registeredAdminRedirect) {
    registeredAdminRedirect(ADMIN_LOGIN_EXPIRED_URL)
    return
  }
  if (typeof window === 'undefined' || !window.location) {
    return
  }
  try {
    window.location.assign(ADMIN_LOGIN_EXPIRED_URL)
  } catch {
    // Ignore navigation errors in non-browser test environments
  }
}

export function handleGlobalQueryError(
  error: unknown,
  handlers: GlobalErrorHandlers = {},
) {
  const checkOnline = handlers.isOnline ?? defaultIsOnline
  const checkAdminContext = handlers.isAdminContext ?? defaultIsAdminContext

  if (isNetworkError(error, checkOnline)) {
    const taggedError = markAsNetworkError(error)
    handlers.onNetworkError?.(taggedError)
    registeredNetworkErrorListener?.(taggedError)
    return
  }

  const status = getErrorHttpStatus(error)
  if (status === 401 && checkAdminContext(error)) {
    if (handlers.onAdminSessionExpired) {
      handlers.onAdminSessionExpired()
    } else {
      defaultClearAdminSession()
      defaultRedirectToAdminLogin()
    }
  }
}

export function createQueryClient(
  handlers: GlobalErrorHandlers = {},
): QueryClient {
  return new QueryClient({
    queryCache: new QueryCache({
      onError: (error) => {
        handleGlobalQueryError(error, handlers)
      },
    }),
    mutationCache: new MutationCache({
      onError: (error) => {
        handleGlobalQueryError(error, handlers)
      },
    }),
    defaultOptions: {
      queries: {
        staleTime: DEFAULT_STALE_TIME_MS,
        gcTime: DEFAULT_GC_TIME_MS,
        retry: shouldRetryQuery,
        refetchOnWindowFocus: false,
      },
      mutations: {
        retry: false,
      },
    },
  })
}

export const queryClient = createQueryClient()
