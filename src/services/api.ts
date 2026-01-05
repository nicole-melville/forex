import { API_CONFIG } from '../utils/config'
import type { LoginCredentials, LoginResponse } from '../types'
import { mockLogin, mockResetPassword } from '../mocks/mockApi'

// Enable mock mode when no backend is available
const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API !== 'false'

class ApiError extends Error {
  constructor(
    message: string,
    public statusCode?: number
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

const createUrl = (endpoint: string): string => {
  return `${API_CONFIG.baseUrl}${endpoint}`
}

const handleResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({
      message: 'An error occurred',
    }))
    throw new ApiError(error.message || 'Request failed', response.status)
  }

  return response.json()
}

const fetchWithTimeout = async (
  url: string,
  options: RequestInit
): Promise<Response> => {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.timeout)

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    })

    clearTimeout(timeoutId)
    return response
  } catch (error) {
    clearTimeout(timeoutId)

    if (error instanceof ApiError) {
      throw error
    }

    if (error instanceof Error && error.name === 'AbortError') {
      throw new ApiError('Request timeout')
    }

    throw new ApiError('Network error')
  }
}

export const login = async (
  credentials: LoginCredentials
): Promise<LoginResponse> => {
  // Use mock API if enabled
  if (USE_MOCK_API) {
    console.log('Using mock API for login')
    return mockLogin(credentials)
  }

  // Real API call
  const response = await fetchWithTimeout(
    createUrl(API_CONFIG.endpoints.login),
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    }
  )

  return handleResponse<LoginResponse>(response)
}

export const resetPassword = async (email: string): Promise<void> => {
  // Use mock API if enabled
  if (USE_MOCK_API) {
    console.log('Using mock API for password reset')
    return mockResetPassword(email)
  }

  // Real API call
  const response = await fetchWithTimeout(
    createUrl(API_CONFIG.endpoints.resetPassword),
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    }
  )

  await handleResponse(response)
}
