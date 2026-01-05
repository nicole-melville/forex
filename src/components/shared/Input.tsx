import { InputHTMLAttributes, memo } from 'react'
import './Input.css'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  touched?: boolean
}

export const Input = memo(({
  label,
  error,
  touched,
  id,
  className = '',
  ...props
}: InputProps) => {
  const inputId = id || props.name
  const showError = touched && error

  return (
    <div className="input-group">
      <label htmlFor={inputId} className="input-label">
        {label}
        {props.required && <span className="input-required">*</span>}
      </label>
      <input
        id={inputId}
        className={`input ${showError ? 'input--error' : ''} ${className}`}
        aria-invalid={showError ? 'true' : 'false'}
        aria-describedby={showError ? `${inputId}-error` : undefined}
        {...props}
      />
      {showError && (
        <p id={`${inputId}-error`} className="input-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
})
