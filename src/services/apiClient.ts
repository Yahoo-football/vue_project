const RAW_API_BASE_URL = import.meta.env.local.VITE_API_BASE_URL?.trim() || '/api'
const USE_PROXY = import.meta.env.DEV

const API_BASE_URL = RAW_API_BASE_URL.replace(/\/$/, '')
const TOKEN_KEY = 'auth_token'

export interface ApiResponse<T> {
  success?: boolean
  message: string
  data?: T
  errors?: Record<string, string[]>
}

export const getStoredToken = () => localStorage.getItem(TOKEN_KEY)

export const setStoredToken = (token: string) => {
  localStorage.setItem(TOKEN_KEY, token)
}

export const clearStoredToken = () => {
  localStorage.removeItem(TOKEN_KEY)
}

export const buildApiUrl = (path: string) => {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`

  if (USE_PROXY) {
    return `/api${normalizedPath}`
  }

  if (/^https?:\/\//i.test(API_BASE_URL)) {
    return `${API_BASE_URL}${normalizedPath}`
  }

  return `${API_BASE_URL}${normalizedPath}`
}

export const readApiErrorMessage = async (response: Response, fallback: string) => {
  const contentType = response.headers.get('content-type') || ''

  if (contentType.includes('application/json')) {
    try {
      const data = (await response.json()) as ApiResponse<unknown>
      return data.message || fallback
    } catch {
      return fallback
    }
  }

  try {
    const text = await response.text()
    return text.trim() || fallback
  } catch {
    return fallback
  }
}

export const requestJson = async <T>(
  path: string,
  options: RequestInit = {},
): Promise<T> => {
  const headers = new Headers(options.headers)

  headers.set('Accept', 'application/json')
  if (!headers.has('Content-Type') && options.body) {
    headers.set('Content-Type', 'application/json')
  }

  const token = getStoredToken()
  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  const response = await fetch(buildApiUrl(path), {
    credentials: 'include',
    ...options,
    headers,
  })

  if (!response.ok) {
    throw new Error(await readApiErrorMessage(response, 'Request failed'))
  }

  return (await response.json()) as T
}
