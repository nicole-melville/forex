import '@testing-library/jest-dom'

// Mock utils/config to avoid import.meta.env issues
jest.mock('./utils/config', () => ({
  API_CONFIG: {
    baseUrl: 'http://localhost:8080',
    endpoints: {
      login: '/api/login',
      resetPassword: '/api/reset-password',
    },
    timeout: 10000,
  },
  WEBSOCKET_CONFIG: {
    url: 'ws://localhost:8080/forex',
    reconnectDelay: 1000,
    maxReconnectDelay: 30000,
    reconnectBackoffMultiplier: 1.5,
    maxReconnectAttempts: 10,
  },
  FORM_CONFIG: {
    fields: {
      email: {
        name: 'email',
        label: 'Email',
        type: 'email',
        placeholder: 'Enter your email',
        required: true,
      },
      password: {
        name: 'password',
        label: 'Password',
        type: 'password',
        placeholder: 'Enter your password',
        required: true,
      },
    },
  },
}))

// Mock services/api to avoid import.meta.env issues
jest.mock('./services/api', () => {
  const mockApi = jest.requireActual('./mocks/mockApi')
  return {
    login: mockApi.mockLogin,
    resetPassword: mockApi.mockResetPassword,
  }
})

// Mock WebSocket
class WebSocketMock {
  static CONNECTING = 0
  static OPEN = 1
  static CLOSING = 2
  static CLOSED = 3

  url: string
  readyState: number = WebSocketMock.CONNECTING
  onopen: ((event: Event) => void) | null = null
  onclose: ((event: CloseEvent) => void) | null = null
  onerror: ((event: Event) => void) | null = null
  onmessage: ((event: MessageEvent) => void) | null = null

  constructor(url: string) {
    this.url = url
  }

  send(_data: string) {}
  close() {
    this.readyState = WebSocketMock.CLOSED
  }
}

global.WebSocket = WebSocketMock as unknown as typeof WebSocket
