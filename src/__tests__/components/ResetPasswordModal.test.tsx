import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ResetPasswordModal } from '../../components/ResetPasswordModal/ResetPasswordModal'
import * as api from '../../services/api'

jest.mock('../../services/api')

describe('ResetPasswordModal', () => {
  const mockOnClose = jest.fn()
  const mockOnSuccess = jest.fn()
  const mockOnError = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders when open', () => {
    render(
      <ResetPasswordModal
        isOpen={true}
        onClose={mockOnClose}
        onSuccess={mockOnSuccess}
        onError={mockOnError}
      />
    )

    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByText(/reset password/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
  })

  it('does not render when closed', () => {
    render(
      <ResetPasswordModal
        isOpen={false}
        onClose={mockOnClose}
        onSuccess={mockOnSuccess}
        onError={mockOnError}
      />
    )

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('closes modal on cancel button', async () => {
    const user = userEvent.setup()
    render(
      <ResetPasswordModal
        isOpen={true}
        onClose={mockOnClose}
        onSuccess={mockOnSuccess}
        onError={mockOnError}
      />
    )

    await user.click(screen.getByRole('button', { name: /cancel/i }))

    expect(mockOnClose).toHaveBeenCalled()
  })

  it('closes modal on close button', async () => {
    const user = userEvent.setup()
    render(
      <ResetPasswordModal
        isOpen={true}
        onClose={mockOnClose}
        onSuccess={mockOnSuccess}
        onError={mockOnError}
      />
    )

    await user.click(screen.getByRole('button', { name: /close modal/i }))

    expect(mockOnClose).toHaveBeenCalled()
  })

  it('validates email before submission', async () => {
    const user = userEvent.setup()
    const mockResetPassword = jest.spyOn(api, 'resetPassword')

    render(
      <ResetPasswordModal
        isOpen={true}
        onClose={mockOnClose}
        onSuccess={mockOnSuccess}
        onError={mockOnError}
      />
    )

    await user.click(screen.getByRole('button', { name: /send reset link/i }))

    await waitFor(() => {
      expect(mockResetPassword).not.toHaveBeenCalled()
      expect(screen.getByText(/email is required/i)).toBeInTheDocument()
    })
  })

  it('submits valid email', async () => {
    const user = userEvent.setup()
    const mockResetPassword = jest
      .spyOn(api, 'resetPassword')
      .mockResolvedValue(undefined)

    render(
      <ResetPasswordModal
        isOpen={true}
        onClose={mockOnClose}
        onSuccess={mockOnSuccess}
        onError={mockOnError}
      />
    )

    await user.type(screen.getByLabelText(/email/i), 'test@example.com')
    await user.click(screen.getByRole('button', { name: /send reset link/i }))

    await waitFor(() => {
      expect(mockResetPassword).toHaveBeenCalledWith('test@example.com')
      expect(mockOnSuccess).toHaveBeenCalled()
      expect(mockOnClose).toHaveBeenCalled()
    })
  })

  it('handles error on submission', async () => {
    const user = userEvent.setup()
    jest
      .spyOn(api, 'resetPassword')
      .mockRejectedValue(new Error('Network error'))

    render(
      <ResetPasswordModal
        isOpen={true}
        onClose={mockOnClose}
        onSuccess={mockOnSuccess}
        onError={mockOnError}
      />
    )

    await user.type(screen.getByLabelText(/email/i), 'test@example.com')
    await user.click(screen.getByRole('button', { name: /send reset link/i }))

    await waitFor(() => {
      expect(mockOnError).toHaveBeenCalledWith('Network error')
    })
  })
})
