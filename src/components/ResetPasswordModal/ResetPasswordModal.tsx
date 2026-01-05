import { useCallback } from 'react'
import { Modal } from '../shared/Modal'
import { Input } from '../shared/Input'
import { Button } from '../shared/Button'
import { resetPassword } from '../../services/api'
import { validateEmail } from '../../utils/validators'
import { getResetPasswordErrorMessage } from '../../utils/errorHandlers'
import { useForm } from '../../hooks/useForm'
import './ResetPasswordModal.css'

interface ResetPasswordModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
  onError: (message: string) => void
}

export const ResetPasswordModal = ({
  isOpen,
  onClose,
  onSuccess,
  onError,
}: ResetPasswordModalProps) => {
  const validate = useCallback((field: keyof { email: string }, value: string) => {
    if (field === 'email') {
      return validateEmail(value)
    }
    return null
  }, [])

  const handleFormSubmit = useCallback(
    async (values: { email: string }) => {
      try {
        await resetPassword(values.email)
        onSuccess()
        onClose()
      } catch (err) {
        const errorMessage = getResetPasswordErrorMessage(err)
        onError(errorMessage)
      }
    },
    [onSuccess, onClose, onError]
  )

  const {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useForm({
    initialValues: { email: '' },
    validate,
    onSubmit: handleFormSubmit,
  })

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Reset Password">
      <div className="reset-password">
        <p className="reset-password__description">
          Enter your email address and we'll send you a link to reset your
          password.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="reset-password__field">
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
          </div>

          <div className="reset-password__actions">
            <Button type="submit" fullWidth isLoading={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send Reset Link'}
            </Button>
            <Button
              type="button"
              variant="secondary"
              fullWidth
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </Modal>
  )
}
