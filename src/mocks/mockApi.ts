import mockData from './mockData.json'
import type { LoginCredentials, LoginResponse } from '../types'

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const mockLogin = async (
  credentials: LoginCredentials
): Promise<LoginResponse> => {
  // Simulate network delay (300-800ms)
  await delay(Math.random() * 500 + 300)

  // Find user with matching email
  const user = mockData.users.find(u => u.email === credentials.email)

  // Check if user exists and password matches
  if (user && user.password === credentials.password) {
    return {
      success: true,
      token: user.token,
      message: 'Login successful',
    }
  }

  // Invalid credentials
  return {
    success: false,
    message: 'Invalid email or password',
  }
}

export const mockResetPassword = async (email: string): Promise<void> => {
  // Simulate network delay
  await delay(Math.random() * 500 + 300)

  // Check if email exists
  const user = mockData.users.find(u => u.email === email)

  if (!user) {
    throw new Error('No account found with that email address')
  }

  // Simulate successful password reset
  console.log(`Password reset link sent to ${email}`)
}
