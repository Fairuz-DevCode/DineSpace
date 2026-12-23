export const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

export async function apiRequest<T>(
  path: string,
  options?: RequestInit & { mock?: () => T | Promise<T> },
): Promise<T> {
  if (USE_MOCK && options?.mock) {
    return options.mock()
  }

  const response = await fetch(path, {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...options?.headers,
    },
    ...options,
  })

  if (!response.ok) {
    throw new Error(`API error ${response.status}: ${response.statusText}`)
  }

  return response.json() as Promise<T>
}
