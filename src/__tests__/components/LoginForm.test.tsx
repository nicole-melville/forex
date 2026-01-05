import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { LoginForm } from '../../components/LoginForm/LoginForm'
import * as api from '../../services/api'

jest.mock('../../services/api')

describe('LoginForm', () => {
  const mockOnSuccess = jest.fn()
  const mockOnError = jest.fn()
  const mockOnResetPassword = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders login form with all fields', () => {
    render(
      <LoginForm
        onSuccess={mockOnSuccess}
        onError={mockOnError}
        onResetPassword={mockOnResetPassword}
      />
    )

    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /forgot your password/i })
    ).toBeInTheDocument()
  })

  it('validates email field on blur', async () => {
    const user = userEvent.setup()
    render(
      <LoginForm
        onSuccess={mockOnSuccess}
        onError={mockOnError}
        onResetPassword={mockOnResetPassword}
      />
    )

    const emailInput = screen.getByLabelText(/email/i)
    await user.click(emailInput)
    await user.tab()

    await waitFor(() => {
      expect(screen.getByText(/email is required/i)).toBeInTheDocument()
    })
  })

  it('validates email format', async () => {
    const user = userEvent.setup()
    render(
      <LoginForm
        onSuccess={mockOnSuccess}
        onError={mockOnError}
        onResetPassword={mockOnResetPassword}
      />
    )

    const emailInput = screen.getByLabelText(/email/i)
    await user.type(emailInput, 'invalid-email')
    await user.tab()

    await waitFor(() => {
      expect(
        screen.getByText(/please enter a valid email address/i)
      ).toBeInTheDocument()
    })
  })

  it('validates password field', async () => {
    const user = userEvent.setup()
    render(
      <LoginForm
        onSuccess={mockOnSuccess}
        onError={mockOnError}
        onResetPassword={mockOnResetPassword}
      />
    )

    const passwordInput = screen.getByLabelText(/password/i)
    await user.click(passwordInput)
    await user.type(passwordInput, '123')
    await user.tab()

    await waitFor(() => {
      expect(
        screen.getByText(/password must be at least 6 characters/i)
      ).toBeInTheDocument()
    })
  })

  it('submits form with valid credentials', async () => {
    const user = userEvent.setup()
    const mockLogin = jest.spyOn(api, 'login').mockResolvedValue({
      success: true,
      token: 'test-token',
    })

    render(
      <LoginForm
        onSuccess={mockOnSuccess}
        onError={mockOnError}
        onResetPassword={mockOnResetPassword}
      />
    )

    await user.type(screen.getByLabelText(/email/i), 'test@example.com')
    await user.type(screen.getByLabelText(/password/i), 'password123')
    await user.click(screen.getByRole('button', { name: /sign in/i }))

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123',
      })
      expect(mockOnSuccess).toHaveBeenCalledWith('test-token')
    })
  })

  it('calls onError on failed login', async () => {
    const user = userEvent.setup()
    jest.spyOn(api, 'login').mockResolvedValue({
      success: false,
      message: 'Invalid credentials',
    })

    render(
      <LoginForm
        onSuccess={mockOnSuccess}
        onError={mockOnError}
        onResetPassword={mockOnResetPassword}
      />
    )

    await user.type(screen.getByLabelText(/email/i), 'test@example.com')
    await user.type(screen.getByLabelText(/password/i), 'wrongpassword')
    await user.click(screen.getByRole('button', { name: /sign in/i }))

    await waitFor(() => {
      expect(mockOnError).toHaveBeenCalledWith('Invalid credentials')
    })
  })

  it('opens reset password modal', async () => {
    const user = userEvent.setup()
    render(
      <LoginForm
        onSuccess={mockOnSuccess}
        onError={mockOnError}
        onResetPassword={mockOnResetPassword}
      />
    )

    await user.click(
      screen.getByRole('button', { name: /forgot your password/i })
    )

    expect(mockOnResetPassword).toHaveBeenCalled()
  })

  it('prevents submission with invalid data', async () => {
    const user = userEvent.setup()
    const mockLogin = jest.spyOn(api, 'login')

    render(
      <LoginForm
        onSuccess={mockOnSuccess}
        onError={mockOnError}
        onResetPassword={mockOnResetPassword}
      />
    )

    await user.click(screen.getByRole('button', { name: /sign in/i }))

    await waitFor(() => {
      expect(mockLogin).not.toHaveBeenCalled()
      expect(screen.getByText(/email is required/i)).toBeInTheDocument()
      expect(screen.getByText(/password is required/i)).toBeInTheDocument()
    })
  })
})
