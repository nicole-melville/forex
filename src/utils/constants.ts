export const VALIDATION_MESSAGES = {
  email: {
    required: 'Email is required',
    invalid: 'Please enter a valid email address',
  },
  password: {
    required: 'Password is required',
    minLength: 'Password must be at least 6 characters',
  },
  general: {
    loginFailed: 'Invalid email or password',
    networkError: 'Network error. Please try again.',
    resetSuccess: 'Password reset link sent to your email',
    resetFailed: 'Failed to send reset link. Please try again.',
  },
}

export const TOAST_DURATION = 5000
