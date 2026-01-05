export interface LoginCredentials {
  email: string
  password: string
}

export interface LoginResponse {
  success: boolean
  token?: string
  message?: string
}

export interface ForexRate {
  pair: string
  price: number
  timestamp: string
  change?: number
}

export interface ValidationError {
  field: string
  message: string
}

export enum WebSocketStatus {
  CONNECTING = 'connecting',
  CONNECTED = 'connected',
  DISCONNECTED = 'disconnected',
  ERROR = 'error',
}

export interface ToastMessage {
  id: string
  type: 'success' | 'error' | 'info'
  message: string
}
