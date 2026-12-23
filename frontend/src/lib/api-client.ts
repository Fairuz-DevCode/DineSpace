import type { FieldValues, Path, UseFormSetError } from 'react-hook-form'
import type { ZodType } from 'zod'

export type ApiPortal = 'client' | 'admin'
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ?? '/api/v1'
).replace(/\/+$/, '')

export const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

export const PORTAL_TOKEN_STORAGE_KEYS: Record<ApiPortal, string> = {
  client: 'dinebook-client-token',
  admin: 'dinebook-admin-token',
}

export interface ApiPaginationMeta {
  current_page: number
  last_page: number
  per_page: number
  total: number
  from: number | null
  to: number | null
}

export interface ApiPaginationLinks {
  first: string | null
  last: string | null
  prev: string | null
  next: string | null
}

export interface ApiSuccessEnvelope<T> {
  status: 'success'
  message?: string
  data: T
}

export interface ApiPaginatedEnvelope<T> {
  status: 'success'
  message?: string
  data: T[]
  meta: ApiPaginationMeta
  links: ApiPaginationLinks
}

export interface PaginatedApiResult<T> {
  data: T[]
  meta: ApiPaginationMeta
  links: ApiPaginationLinks
  message?: string
}

export interface ApiErrorEnvelope {
  status: 'error'
  error_code: string
  message: string
  errors?: Record<string, string[]> | unknown[]
}

export type FieldErrorsMap = Record<string, string[]>

export interface ApiClientErrorInit {
  message: string
  httpStatus: number
  errorCode: string
  fieldErrors?: FieldErrorsMap
  portal?: ApiPortal
  isNetworkError?: boolean
}

export class ApiClientError extends Error {
  readonly httpStatus: number
  readonly errorCode: string
  readonly fieldErrors: FieldErrorsMap
  readonly portal?: ApiPortal
  readonly isNetworkError: boolean

  constructor(init: ApiClientErrorInit) {
    super(init.message)
    this.name = 'ApiClientError'
    this.httpStatus = init.httpStatus
    this.errorCode = init.errorCode
    this.fieldErrors = init.fieldErrors ?? {}
    this.portal = init.portal
    this.isNetworkError = init.isNetworkError ?? false
  }
}

export function normalizeFieldErrors(rawErrors: unknown): FieldErrorsMap {
  if (!rawErrors || Array.isArray(rawErrors) || typeof rawErrors !== 'object') {
    return {}
  }

  const normalized: FieldErrorsMap = {}
  for (const [key, value] of Object.entries(rawErrors)) {
    if (Array.isArray(value)) {
      const messages = value.filter(
        (item): item is string => typeof item === 'string' && item.length > 0,
      )
      if (messages.length > 0) {
        normalized[key] = messages
      }
    } else if (typeof value === 'string' && value.length > 0) {
      normalized[key] = [value]
    }
  }
  return normalized
}

export function applyApiErrorsToForm<TFieldValues extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<TFieldValues>,
): boolean {
  if (!(error instanceof ApiClientError)) {
    return false
  }
  const entries = Object.entries(error.fieldErrors)
  if (entries.length === 0) {
    return false
  }

  for (const [field, messages] of entries) {
    const firstMessage = messages[0]
    if (firstMessage) {
      setError(field as Path<TFieldValues>, {
        type: 'server',
        message: firstMessage,
      })
    }
  }
  return true
}

function defaultErrorCodeForStatus(status: number): string {
  switch (status) {
    case 401:
      return 'UNAUTHORIZED'
    case 403:
      return 'FORBIDDEN'
    case 404:
      return 'RESOURCE_NOT_FOUND'
    case 422:
      return 'VALIDATION_ERROR'
    case 429:
      return 'RATE_LIMITED'
    default:
      return status >= 500 ? 'INTERNAL_ERROR' : 'API_ERROR'
  }
}

type TokenGetter = () => string | null | undefined

const tokenProviders: Partial<Record<ApiPortal, TokenGetter>> = {}

export function setAuthTokenProvider(
  portal: ApiPortal,
  getter: TokenGetter | null,
) {
  if (getter) {
    tokenProviders[portal] = getter
  } else {
    delete tokenProviders[portal]
  }
}

export function getAuthToken(portal: ApiPortal): string | null {
  const provider = tokenProviders[portal]
  if (provider) {
    const token = provider()
    return token ?? null
  }
  if (typeof window === 'undefined') {
    return null
  }
  try {
    return window.localStorage.getItem(PORTAL_TOKEN_STORAGE_KEYS[portal])
  } catch {
    return null
  }
}

export interface MockRequestContext {
  method: HttpMethod
  path: string
  params: Record<string, string>
  searchParams: URLSearchParams
  body: unknown
  headers: Record<string, string>
  portal: ApiPortal
}

export type MockHandler<T = unknown> = (
  ctx: MockRequestContext,
) => T | Promise<T>

interface MockRouteEntry {
  method: HttpMethod | '*'
  pattern: string | RegExp
  handler: MockHandler
}

const mockRegistry: MockRouteEntry[] = []

export function registerMockHandler(
  method: HttpMethod | '*',
  pattern: string | RegExp,
  handler: MockHandler,
): () => void {
  const entry: MockRouteEntry = { method, pattern, handler }
  mockRegistry.push(entry)
  return () => {
    const idx = mockRegistry.indexOf(entry)
    if (idx !== -1) {
      mockRegistry.splice(idx, 1)
    }
  }
}

export function clearMockHandlers() {
  mockRegistry.length = 0
}

function normalizeEndpointPath(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path
  }
  const withLeadingSlash = path.startsWith('/') ? path : `/${path}`
  if (
    withLeadingSlash === API_BASE_URL ||
    withLeadingSlash.startsWith(`${API_BASE_URL}/`)
  ) {
    return withLeadingSlash.slice(API_BASE_URL.length) || '/'
  }
  return withLeadingSlash
}

function matchMockRoute(
  method: HttpMethod,
  pathname: string,
): { handler: MockHandler; params: Record<string, string> } | null {
  for (let i = mockRegistry.length - 1; i >= 0; i -= 1) {
    const entry = mockRegistry[i]
    if (!entry) continue
    if (entry.method !== '*' && entry.method !== method) {
      continue
    }

    if (entry.pattern instanceof RegExp) {
      if (entry.pattern.test(pathname)) {
        return { handler: entry.handler, params: {} }
      }
      continue
    }

    const normalizedPattern = normalizeEndpointPath(entry.pattern)
    if (normalizedPattern === pathname) {
      return { handler: entry.handler, params: {} }
    }

    const patternSegments = normalizedPattern.split('/').filter(Boolean)
    const pathSegments = pathname.split('/').filter(Boolean)
    if (patternSegments.length !== pathSegments.length) {
      continue
    }

    const params: Record<string, string> = {}
    let matched = true
    for (let j = 0; j < patternSegments.length; j += 1) {
      const patternSeg = patternSegments[j]!
      const pathSeg = pathSegments[j]!
      if (patternSeg.startsWith(':')) {
        params[patternSeg.slice(1)] = decodeURIComponent(pathSeg)
      } else if (patternSeg !== pathSeg) {
        matched = false
        break
      }
    }

    if (matched) {
      return { handler: entry.handler, params }
    }
  }
  return null
}

function simulateMockLatency(
  latency: number | [number, number] = [150, 350],
): Promise<void> {
  const ms = Array.isArray(latency)
    ? Math.floor(Math.random() * (latency[1] - latency[0] + 1)) + latency[0]
    : latency
  if (ms <= 0) {
    return Promise.resolve()
  }
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

export type QueryParams = Record<
  string,
  string | number | boolean | null | undefined
>

export interface ApiRequestOptions<T> extends Omit<
  RequestInit,
  'body' | 'headers'
> {
  portal?: ApiPortal
  headers?: Record<string, string>
  query?: QueryParams
  body?: unknown
  guestAccessToken?: string | null
  schema?: ZodType<T>
  mock?: () => T | Promise<T>
  useMock?: boolean
  mockLatencyMs?: number | [number, number]
  baseUrl?: string
}

function buildUrl(path: string, baseUrl: string, query?: QueryParams): string {
  const isAbsolute = /^https?:\/\//i.test(path)
  const cleanBase = baseUrl.replace(/\/+$/, '')

  let url: string
  if (isAbsolute) {
    url = path
  } else {
    const normalizedPath = normalizeEndpointPath(path)
    url = `${cleanBase}${normalizedPath}`
  }

  if (!query) {
    return url
  }

  const searchParams = new URLSearchParams()
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== null) {
      searchParams.set(key, String(value))
    }
  }

  const queryString = searchParams.toString()
  if (!queryString) {
    return url
  }
  return url.includes('?') ? `${url}&${queryString}` : `${url}?${queryString}`
}

function parsePathnameAndSearch(
  path: string,
  query?: QueryParams,
): { pathname: string; searchParams: URLSearchParams } {
  const normalized = normalizeEndpointPath(path)
  const [rawPathname, rawSearch = ''] = normalized.split('?')
  const searchParams = new URLSearchParams(rawSearch)
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== null) {
        searchParams.set(key, String(value))
      }
    }
  }
  return { pathname: rawPathname ?? '/', searchParams }
}

function isSuccessEnvelope(
  value: unknown,
): value is ApiSuccessEnvelope<unknown> {
  return (
    typeof value === 'object' &&
    value !== null &&
    'status' in value &&
    (value as { status?: unknown }).status === 'success' &&
    'data' in value
  )
}

function isErrorEnvelope(value: unknown): value is ApiErrorEnvelope {
  return (
    typeof value === 'object' &&
    value !== null &&
    'status' in value &&
    (value as { status?: unknown }).status === 'error'
  )
}

async function parseJsonSafe(response: Response): Promise<unknown> {
  const text = await response.text()
  if (!text) {
    return null
  }
  try {
    return JSON.parse(text) as unknown
  } catch {
    return null
  }
}

async function executeRawRequest(
  path: string,
  options: ApiRequestOptions<unknown> = {},
): Promise<unknown> {
  const portal: ApiPortal = options.portal ?? 'client'
  const method = (options.method ?? 'GET').toUpperCase() as HttpMethod
  const headers: Record<string, string> = {
    Accept: 'application/json',
    ...options.headers,
  }

  const token = getAuthToken(portal)
  if (token && !headers.Authorization) {
    headers.Authorization = `Bearer ${token}`
  }

  if (options.guestAccessToken) {
    headers['X-Guest-Access-Token'] = options.guestAccessToken
  }

  const shouldUseMock = options.useMock ?? USE_MOCK

  if (shouldUseMock) {
    if (options.mock) {
      await simulateMockLatency(options.mockLatencyMs ?? 0)
      return options.mock()
    }

    const { pathname, searchParams } = parsePathnameAndSearch(
      path,
      options.query,
    )
    const matched = matchMockRoute(method, pathname)
    if (matched) {
      await simulateMockLatency(options.mockLatencyMs)
      return matched.handler({
        method,
        path: pathname,
        params: matched.params,
        searchParams,
        body: options.body,
        headers,
        portal,
      })
    }
  }

  const isFormData =
    typeof FormData !== 'undefined' && options.body instanceof FormData

  let serializedBody: BodyInit | undefined
  if (options.body !== undefined) {
    if (isFormData) {
      serializedBody = options.body as FormData
    } else if (typeof options.body === 'string') {
      headers['Content-Type'] = headers['Content-Type'] ?? 'application/json'
      serializedBody = options.body
    } else {
      headers['Content-Type'] = headers['Content-Type'] ?? 'application/json'
      serializedBody = JSON.stringify(options.body)
    }
  }

  const url = buildUrl(path, options.baseUrl ?? API_BASE_URL, options.query)

  let response: Response
  try {
    response = await fetch(url, {
      ...options,
      method,
      headers,
      body: serializedBody,
    })
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Network connection failed'
    throw new ApiClientError({
      message,
      httpStatus: 0,
      errorCode: 'NETWORK_ERROR',
      portal,
      isNetworkError: true,
    })
  }

  if (response.status === 204) {
    return null
  }

  const payload = await parseJsonSafe(response)

  if (!response.ok || isErrorEnvelope(payload)) {
    const errorPayload = isErrorEnvelope(payload) ? payload : null
    const httpStatus = response.ok ? 400 : response.status
    const errorCode =
      errorPayload?.error_code ?? defaultErrorCodeForStatus(httpStatus)
    const message =
      errorPayload?.message ??
      (response.statusText || `API request failed (${httpStatus})`)
    const fieldErrors = normalizeFieldErrors(errorPayload?.errors)

    throw new ApiClientError({
      message,
      httpStatus,
      errorCode,
      fieldErrors,
      portal,
    })
  }

  return payload
}

export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions<T> = {},
): Promise<T> {
  const payload = await executeRawRequest(
    path,
    options as ApiRequestOptions<unknown>,
  )
  const unwrapped = isSuccessEnvelope(payload) ? payload.data : payload

  if (options.schema) {
    return options.schema.parse(unwrapped)
  }

  return unwrapped as T
}

export async function apiRequestPaginated<T>(
  path: string,
  options: Omit<ApiRequestOptions<PaginatedApiResult<T>>, 'schema'> & {
    itemSchema?: ZodType<T>
    schema?: ZodType<PaginatedApiResult<T>>
  } = {},
): Promise<PaginatedApiResult<T>> {
  const payload = await executeRawRequest(
    path,
    options as ApiRequestOptions<unknown>,
  )

  const envelope = payload as ApiPaginatedEnvelope<T>
  const items = options.itemSchema
    ? envelope.data.map((item) => options.itemSchema!.parse(item))
    : envelope.data

  const result: PaginatedApiResult<T> = {
    data: items,
    meta: envelope.meta,
    links: envelope.links,
    message: envelope.message,
  }

  if (options.schema) {
    return options.schema.parse(result)
  }

  return result
}
