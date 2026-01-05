import { useState } from 'react'
import { LoginForm } from './components/LoginForm/LoginForm'
import { ResetPasswordModal } from './components/ResetPasswordModal/ResetPasswordModal'
import { RateTicker } from './components/RateTicker/RateTicker'
import { ToastContainer } from './components/shared/Toast'
import { useToast } from './hooks/useToast'
import { VALIDATION_MESSAGES } from './utils/constants'
import './App.css'

function App() {
  const [isResetModalOpen, setIsResetModalOpen] = useState(false)
  const { toasts, showToast, removeToast } = useToast()

  const handleLoginSuccess = (token: string) => {
    console.log('Login successful, token:', token)
    showToast('Login successful! Welcome back.', 'success')
  }

  const handleLoginError = (message: string) => {
    showToast(message, 'error')
  }

  const handleResetSuccess = () => {
    showToast(VALIDATION_MESSAGES.general.resetSuccess, 'success')
  }

  const handleResetError = (message: string) => {
    showToast(message, 'error')
  }

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__brand">
          <div className="app__logo">FX</div>
          <div className="app__brand-text">
            <h1 className="app__brand-title">ForexTrade</h1>
            <p className="app__brand-subtitle">Professional Trading Platform</p>
          </div>
        </div>
      </header>

      <main className="app__main">
        <div className="app__container">
          <div className="app__content">
            <section className="app__section" aria-label="Live forex rates">
              <RateTicker />
            </section>

            <section className="app__section" aria-label="Login">
              <LoginForm
                onSuccess={handleLoginSuccess}
                onError={handleLoginError}
                onResetPassword={() => setIsResetModalOpen(true)}
              />
            </section>
          </div>
        </div>
      </main>

      <footer className="app__footer">
        <p className="app__footer-text">
          &copy; 2026 ForexTrade. Nicole Melville.
        </p>
      </footer>

      <ResetPasswordModal
        isOpen={isResetModalOpen}
        onClose={() => setIsResetModalOpen(false)}
        onSuccess={handleResetSuccess}
        onError={handleResetError}
      />

      <ToastContainer toasts={toasts} onClose={removeToast} />
    </div>
  )
}

export default App
