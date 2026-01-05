import { VALIDATION_MESSAGES } from './constants'

export const getErrorMessage = (
  error: unknown,
  fallbackMessage: string
): string => {
  return error instanceof Error ? error.message : fallbackMessage
}

export const getLoginErrorMessage = (error: unknown): string => {
  return getErrorMessage(error, VALIDATION_MESSAGES.general.networkError)
}

export const getResetPasswordErrorMessage = (error: unknown): string => {
  return getErrorMessage(error, VALIDATION_MESSAGES.general.resetFailed)
}
