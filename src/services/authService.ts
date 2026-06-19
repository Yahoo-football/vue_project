import {
  type ApiResponse,
  clearStoredToken,
  requestJson,
  setStoredToken,
} from './apiClient'

export interface AuthCredentials {
  email: string
  password: string
}

export interface RegisterPayload extends AuthCredentials {
  name: string
  password_confirmation: string
}

export interface AuthUser {
  id?: number
  name?: string
  email?: string
}

export interface AuthPayload {
  user?: AuthUser
  token?: string
}

class AuthService {
  async login(credentials: AuthCredentials): Promise<AuthPayload> {
    const data = await requestJson<ApiResponse<AuthPayload>>('/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    })

    if (data.data?.token) {
      setStoredToken(data.data.token)
    }

    return data.data || {}
  }

  async register(payload: RegisterPayload): Promise<AuthPayload> {
    const data = await requestJson<ApiResponse<AuthPayload>>('/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    })

    if (data.data?.token) {
      setStoredToken(data.data.token)
    }

    return data.data || {}
  }

  async profile(): Promise<AuthUser> {
    const data = await requestJson<ApiResponse<AuthUser>>('/profile')
    return data.data || {}
  }

  async logout(): Promise<void> {
    await requestJson<ApiResponse<null>>('/logout', {
      method: 'POST',
    })
    clearStoredToken()
  }
}

export default new AuthService()
