export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
  endpoints: {
    login: '/api/login',
    resetPassword: '/api/reset-password',
  },
  timeout: 10000,
}

export const WEBSOCKET_CONFIG = {
  url: import.meta.env.VITE_WS_URL || 'ws://stream.tradingeconomics.com/?client=guest:guest',
  reconnectDelay: 1000,
  maxReconnectDelay: 30000,
  reconnectBackoffMultiplier: 1.5,
  maxReconnectAttempts: 10,
}
