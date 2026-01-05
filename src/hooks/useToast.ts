import { useState, useCallback } from 'react'
import { ToastMessage } from '../types'
import { TOAST_DURATION } from '../utils/constants'

interface UseToastReturn {
  toasts: ToastMessage[]
  showToast: (
    message: string,
    type: 'success' | 'error' | 'info'
  ) => void
  removeToast: (id: string) => void
}

export const useToast = (): UseToastReturn => {
  const [toasts, setToasts] = useState<ToastMessage[]>([])

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }, [])

  const showToast = useCallback(
    (message: string, type: 'success' | 'error' | 'info' = 'info') => {
      const id = `${Date.now()}-${Math.random()}`
      const toast: ToastMessage = { id, message, type }

      setToasts(prev => [...prev, toast])

      setTimeout(() => {
        removeToast(id)
      }, TOAST_DURATION)
    },
    [removeToast]
  )

  return { toasts, showToast, removeToast }
}
