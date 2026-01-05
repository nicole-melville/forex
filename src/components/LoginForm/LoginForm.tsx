import { useLoginForm } from '../../hooks/useLoginForm'
import { login } from '../../services/api'
import { Input } from '../shared/Input'
import { Button } from '../shared/Button'
import { Card } from '../shared/Card'
import { VALIDATION_MESSAGES } from '../../utils/constants'
import { getLoginErrorMessage } from '../../utils/errorHandlers'
import './LoginForm.css'

interface LoginFormProps {
  onSuccess: (token: string) => void
  onError: (message: string) => void
  onResetPassword: () => void
}

export const LoginForm = ({
  onSuccess,
  onError,
  onResetPassword,
}: LoginFormProps) => {
  const {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useLoginForm()

  const onSubmit = handleSubmit(async credentials => {
    try {
      const response = await login(credentials)

      if (response.success && response.token) {
        onSuccess(response.token)
      } else {
        const errorMessage =
          response.message || VALIDATION_MESSAGES.general.loginFailed
        onError(errorMessage)
      }
    } catch (error) {
      const errorMessage = getLoginErrorMessage(error)
      onError(errorMessage)
    }
  })

  return (
    <Card className="login-form">
      <div className="login-form__header">
        <h1 className="login-form__title">Welcome Back</h1>
        <p className="login-form__subtitle">
          Sign in to your account to continue
        </p>
      </div>

      <form onSubmit={onSubmit} noValidate>
        <div className="login-form__fields">
          <Input
            label="Email"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.email}
            touched={touched.email}
            required
            autoComplete="email"
            autoFocus
          />

          <Input
            label="Password"
            name="password"
            type="password"
            placeholder="Enter your password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.password}
            touched={touched.password}
            required
            autoComplete="current-password"
          />
        </div>

        <div className="login-form__actions">
          <Button type="submit" fullWidth isLoading={isSubmitting}>
            {isSubmitting ? 'Signing in...' : 'Sign In'}
          </Button>

          <button
            type="button"
            className="login-form__forgot"
            onClick={onResetPassword}
          >
            Forgot your password?
          </button>
        </div>
      </form>
    </Card>
  )
}
