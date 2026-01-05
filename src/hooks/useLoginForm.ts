import { useState, useCallback, FormEvent, ChangeEvent } from 'react'
import { validateEmail, validatePassword } from '../utils/validators'
import type { LoginCredentials } from '../types'

interface UseLoginFormReturn {
  values: LoginCredentials
  errors: Partial<LoginCredentials>
  touched: Partial<Record<keyof LoginCredentials, boolean>>
  isSubmitting: boolean
  handleChange: (e: ChangeEvent<HTMLInputElement>) => void
  handleBlur: (e: ChangeEvent<HTMLInputElement>) => void
  handleSubmit: (
    onSubmit: (credentials: LoginCredentials) => Promise<void>
  ) => (e: FormEvent<HTMLFormElement>) => Promise<void>
}

const initialValues: LoginCredentials = {
  email: '',
  password: '',
}

export const useLoginForm = (): UseLoginFormReturn => {
  const [values, setValues] = useState<LoginCredentials>(initialValues)
  const [errors, setErrors] = useState<Partial<LoginCredentials>>({})
  const [touched, setTouched] = useState<
    Partial<Record<keyof LoginCredentials, boolean>>
  >({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validateField = useCallback(
    (field: keyof LoginCredentials, value: string): string | null => {
      switch (field) {
        case 'email':
          return validateEmail(value)
        case 'password':
          return validatePassword(value)
        default:
          return null
      }
    },
    []
  )

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target
      const field = name as keyof LoginCredentials

      setValues(prev => ({ ...prev, [field]: value }))

      if (touched[field]) {
        const error = validateField(field, value)
        setErrors(prev => ({
          ...prev,
          [field]: error || undefined,
        }))
      }
    },
    [touched, validateField]
  )

  const handleBlur = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target
      const field = name as keyof LoginCredentials

      setTouched(prev => ({ ...prev, [field]: true }))

      const error = validateField(field, value)
      setErrors(prev => ({
        ...prev,
        [field]: error || undefined,
      }))
    },
    [validateField]
  )

  const handleSubmit = useCallback(
    (onSubmit: (credentials: LoginCredentials) => Promise<void>) =>
      async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const emailError = validateField('email', values.email)
        const passwordError = validateField('password', values.password)

        const newErrors: Partial<LoginCredentials> = {}
        if (emailError) newErrors.email = emailError
        if (passwordError) newErrors.password = passwordError

        setErrors(newErrors)
        setTouched({ email: true, password: true })

        if (Object.keys(newErrors).length > 0) {
          return
        }

        setIsSubmitting(true)
        try {
          await onSubmit(values)
        } finally {
          setIsSubmitting(false)
        }
      },
    [values, validateField]
  )

  return {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
  }
}
