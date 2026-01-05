import { VALIDATION_MESSAGES } from './constants'

export const validateEmail = (email: string): string | null => {
  if (!email.trim()) {
    return VALIDATION_MESSAGES.email.required
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return VALIDATION_MESSAGES.email.invalid
  }

  return null
}

export const validatePassword = (password: string): string | null => {
  if (!password) {
    return VALIDATION_MESSAGES.password.required
  }

  if (password.length < 6) {
    return VALIDATION_MESSAGES.password.minLength
  }

  return null
}

export const formatCurrency = (value: number): string => {
  return value.toFixed(5)
}

export const formatTimestamp = (timestamp: string): string => {
  const date = new Date(timestamp)
  return date.toLocaleString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
}
