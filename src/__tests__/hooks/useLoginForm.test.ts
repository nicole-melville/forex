import { renderHook, act } from '@testing-library/react'
import { useLoginForm } from '../../hooks/useLoginForm'

describe('useLoginForm', () => {
  it('initializes with empty values', () => {
    const { result } = renderHook(() => useLoginForm())

    expect(result.current.values).toEqual({
      email: '',
      password: '',
    })
    expect(result.current.errors).toEqual({})
    expect(result.current.touched).toEqual({})
    expect(result.current.isSubmitting).toBe(false)
  })

  it('updates values on change', () => {
    const { result } = renderHook(() => useLoginForm())

    act(() => {
      result.current.handleChange({
        target: { name: 'email', value: 'test@example.com' },
      } as React.ChangeEvent<HTMLInputElement>)
    })

    expect(result.current.values.email).toBe('test@example.com')
  })

  it('validates on blur', () => {
    const { result } = renderHook(() => useLoginForm())

    act(() => {
      result.current.handleBlur({
        target: { name: 'email', value: '' },
      } as React.ChangeEvent<HTMLInputElement>)
    })

    expect(result.current.errors.email).toBe('Email is required')
    expect(result.current.touched.email).toBe(true)
  })

  it('validates email format', () => {
    const { result } = renderHook(() => useLoginForm())

    act(() => {
      result.current.handleBlur({
        target: { name: 'email', value: 'invalid-email' },
      } as React.ChangeEvent<HTMLInputElement>)
    })

    expect(result.current.errors.email).toBe(
      'Please enter a valid email address'
    )
  })

  it('validates password length', () => {
    const { result } = renderHook(() => useLoginForm())

    act(() => {
      result.current.handleBlur({
        target: { name: 'password', value: '123' },
      } as React.ChangeEvent<HTMLInputElement>)
    })

    expect(result.current.errors.password).toBe(
      'Password must be at least 6 characters'
    )
  })

  it('prevents submission with invalid data', async () => {
    const { result } = renderHook(() => useLoginForm())
    const mockSubmit = jest.fn()

    const submitHandler = result.current.handleSubmit(mockSubmit)

    await act(async () => {
      await submitHandler({
        preventDefault: jest.fn(),
      } as unknown as React.FormEvent<HTMLFormElement>)
    })

    expect(mockSubmit).not.toHaveBeenCalled()
    expect(result.current.errors.email).toBe('Email is required')
    expect(result.current.errors.password).toBe('Password is required')
  })

  it('calls onSubmit with valid data', async () => {
    const { result } = renderHook(() => useLoginForm())
    const mockSubmit = jest.fn().mockResolvedValue(undefined)

    act(() => {
      result.current.handleChange({
        target: { name: 'email', value: 'test@example.com' },
      } as React.ChangeEvent<HTMLInputElement>)
    })

    act(() => {
      result.current.handleChange({
        target: { name: 'password', value: 'password123' },
      } as React.ChangeEvent<HTMLInputElement>)
    })

    const submitHandler = result.current.handleSubmit(mockSubmit)

    await act(async () => {
      await submitHandler({
        preventDefault: jest.fn(),
      } as unknown as React.FormEvent<HTMLFormElement>)
    })

    expect(mockSubmit).toHaveBeenCalledWith({
      email: 'test@example.com',
      password: 'password123',
    })
  })

  it('sets isSubmitting during submission', async () => {
    const { result } = renderHook(() => useLoginForm())
    let resolveSubmit: () => void

    const mockSubmit = jest.fn(
      () =>
        new Promise<void>(resolve => {
          resolveSubmit = resolve
        })
    )

    act(() => {
      result.current.handleChange({
        target: { name: 'email', value: 'test@example.com' },
      } as React.ChangeEvent<HTMLInputElement>)
    })

    act(() => {
      result.current.handleChange({
        target: { name: 'password', value: 'password123' },
      } as React.ChangeEvent<HTMLInputElement>)
    })

    const submitHandler = result.current.handleSubmit(mockSubmit)

    let submitPromise: Promise<void>

    await act(async () => {
      submitPromise = submitHandler({
        preventDefault: jest.fn(),
      } as unknown as React.FormEvent<HTMLFormElement>)
    })

    expect(result.current.isSubmitting).toBe(true)

    await act(async () => {
      resolveSubmit()
      await submitPromise
    })

    expect(result.current.isSubmitting).toBe(false)
  })
})
