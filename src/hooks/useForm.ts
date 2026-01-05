import { useState, useCallback, FormEvent, ChangeEvent } from 'react'

interface UseFormOptions<T> {
  initialValues: T
  validate: (field: keyof T, value: string) => string | null
  onSubmit: (values: T) => Promise<void>
}

interface UseFormReturn<T> {
  values: T
  errors: Partial<Record<keyof T, string>>
  touched: Partial<Record<keyof T, boolean>>
  isSubmitting: boolean
  handleChange: (e: ChangeEvent<HTMLInputElement>) => void
  handleBlur: (e: ChangeEvent<HTMLInputElement>) => void
  handleSubmit: (e: FormEvent<HTMLFormElement>) => Promise<void>
}

export const useForm = <T extends Record<string, string>>({
  initialValues,
  validate,
  onSubmit,
}: UseFormOptions<T>): UseFormReturn<T> => {
  const [values, setValues] = useState<T>(initialValues)
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({})
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target
      const field = name as keyof T

      setValues(prev => ({ ...prev, [field]: value }))

      if (touched[field]) {
        const error = validate(field, value)
        setErrors(prev => ({
          ...prev,
          [field]: error || undefined,
        }))
      }
    },
    [touched, validate]
  )

  const handleBlur = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target
      const field = name as keyof T

      setTouched(prev => ({ ...prev, [field]: true }))

      const error = validate(field, value)
      setErrors(prev => ({
        ...prev,
        [field]: error || undefined,
      }))
    },
    [validate]
  )

  const handleSubmit = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault()

      const newErrors: Partial<Record<keyof T, string>> = {}
      const newTouched: Partial<Record<keyof T, boolean>> = {}

      for (const key in values) {
        const error = validate(key as keyof T, values[key])
        if (error) {
          newErrors[key as keyof T] = error
        }
        newTouched[key as keyof T] = true
      }

      setErrors(newErrors)
      setTouched(newTouched)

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
    [values, validate, onSubmit]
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
