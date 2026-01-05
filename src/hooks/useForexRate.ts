import { useState, useEffect, useRef, useCallback } from 'react'
import { WEBSOCKET_CONFIG } from '../utils/config'
import { WebSocketStatus, ForexRate } from '../types'

interface UseForexRateReturn {
  rate: ForexRate | null
  status: WebSocketStatus
  history: number[]
  error: string | null
}

export const useForexRate = (): UseForexRateReturn => {
  const [rate, setRate] = useState<ForexRate | null>(null)
  const [status, setStatus] = useState<WebSocketStatus>(
    WebSocketStatus.CONNECTING
  )
  const [history, setHistory] = useState<number[]>([])
  const [error, setError] = useState<string | null>(null)

  const wsRef = useRef<WebSocket | null>(null)
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const reconnectAttemptsRef = useRef(0)
  const reconnectDelayRef = useRef(WEBSOCKET_CONFIG.reconnectDelay)
  const previousPriceRef = useRef<number | null>(null)

  const connect = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      return
    }

    setStatus(WebSocketStatus.CONNECTING)
    setError(null)

    try {
      const ws = new WebSocket(WEBSOCKET_CONFIG.url)

      ws.onopen = () => {
        console.log('WebSocket connected')
        setStatus(WebSocketStatus.CONNECTED)
        setError(null)
        reconnectAttemptsRef.current = 0
        reconnectDelayRef.current = WEBSOCKET_CONFIG.reconnectDelay
          // Subscribe to EURUSD feed
          ws.send(JSON.stringify({ topic: 'subscribe', to: 'EURUSD:CUR' }))
      }

      ws.onmessage = event => {
        try {
          const raw = JSON.parse(event.data)
          const timestamp = raw.timestamp ? raw.timestamp : new Date().toISOString()
          const data: ForexRate = { ...raw, timestamp }

          const change =
            previousPriceRef.current !== null
              ? data.price - previousPriceRef.current
              : 0

          const rateWithChange = { ...data, change }
          setRate(rateWithChange)

          setHistory(prev => {
            const newHistory = [...prev, data.price]
            return newHistory.slice(-10)
          })

          previousPriceRef.current = data.price
        } catch (err) {
          console.error('Failed to parse WebSocket message:', err)
        }
      }

      ws.onerror = () => {
        console.error('WebSocket error')
        setStatus(WebSocketStatus.ERROR)
        setError('Connection error')
      }

      ws.onclose = () => {
        console.log('WebSocket closed')
        setStatus(WebSocketStatus.DISCONNECTED)

        if (
          reconnectAttemptsRef.current < WEBSOCKET_CONFIG.maxReconnectAttempts
        ) {
          const delay = Math.min(
            reconnectDelayRef.current,
            WEBSOCKET_CONFIG.maxReconnectDelay
          )

          console.log(`Reconnecting in ${delay}ms...`)

          reconnectTimeoutRef.current = setTimeout(() => {
            reconnectAttemptsRef.current += 1
            reconnectDelayRef.current = Math.floor(
              reconnectDelayRef.current *
                WEBSOCKET_CONFIG.reconnectBackoffMultiplier
            )
            connect()
          }, delay)
        } else {
          setError('Failed to connect after multiple attempts')
        }
      }

      wsRef.current = ws
    } catch (err) {
      console.error('Failed to create WebSocket:', err)
      setStatus(WebSocketStatus.ERROR)
      setError('Failed to create connection')
    }
  }, [])

  useEffect(() => {
    connect()

    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current)
      }
      if (wsRef.current) {
        wsRef.current.close()
        wsRef.current = null
      }
    }
  }, [connect])

  return { rate, status, history, error }
}
