import { renderHook, act, waitFor } from '@testing-library/react'
import { useForexRate } from '../../hooks/useForexRate'
import { WebSocketStatus } from '../../types'

describe('useForexRate', () => {
  let mockWebSocket: {
    url?: string
    send: jest.Mock
    close: jest.Mock
    addEventListener: jest.Mock
    removeEventListener: jest.Mock
    readyState: number
    onopen: ((event: Event) => void) | null
    onmessage: ((event: MessageEvent) => void) | null
    onerror: ((event: Event) => void) | null
    onclose: ((event: CloseEvent) => void) | null
  }

  beforeEach(() => {
    jest.clearAllMocks()

    mockWebSocket = {
      send: jest.fn(),
      close: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      readyState: WebSocket.OPEN,
      onopen: null,
      onmessage: null,
      onerror: null,
      onclose: null,
    }

    // Override the global WebSocket mock from setupTests
    const WebSocketConstructor = jest.fn((url: string) => {
      mockWebSocket.url = url
      return mockWebSocket
    }) as any

    WebSocketConstructor.CONNECTING = 0
    WebSocketConstructor.OPEN = 1
    WebSocketConstructor.CLOSING = 2
    WebSocketConstructor.CLOSED = 3

    global.WebSocket = WebSocketConstructor
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it('initializes with connecting status', () => {
    const { result } = renderHook(() => useForexRate())

    expect(result.current.rate).toBeNull()
    expect(result.current.status).toBe(WebSocketStatus.CONNECTING)
    expect(result.current.history).toEqual([])
    expect(result.current.error).toBeNull()
  })

  it('creates WebSocket connection on mount', () => {
    renderHook(() => useForexRate())

    expect(global.WebSocket).toHaveBeenCalledWith(
      expect.stringContaining('ws://')
    )
  })

  it('updates status to connected when WebSocket opens', async () => {
    const { result } = renderHook(() => useForexRate())

    // Wait for the WebSocket to be created and handlers to be attached
    await waitFor(() => {
      expect(mockWebSocket.onopen).not.toBeNull()
    })

    act(() => {
      mockWebSocket.onopen!(new Event('open'))
    })

    await waitFor(() => {
      expect(result.current.status).toBe(WebSocketStatus.CONNECTED)
    })
  })

  it('updates rate when receiving message', async () => {
    const { result } = renderHook(() => useForexRate())

    const mockData = {
      pair: 'EUR/USD',
      price: 1.08534,
      timestamp: '2026-01-05T10:30:00Z',
    }

    // Wait for handlers to be attached
    await waitFor(() => {
      expect(mockWebSocket.onopen).not.toBeNull()
    })

    act(() => {
      mockWebSocket.onopen!(new Event('open'))
    })

    act(() => {
      mockWebSocket.onmessage!(
        new MessageEvent('message', {
          data: JSON.stringify(mockData),
        })
      )
    })

    await waitFor(() => {
      expect(result.current.rate).toMatchObject({
        pair: 'EUR/USD',
        price: 1.08534,
        timestamp: '2026-01-05T10:30:00Z',
      })
      expect(result.current.history).toContain(1.08534)
    })
  })

  it('calculates price change', async () => {
    const { result } = renderHook(() => useForexRate())

    const firstMessage = {
      pair: 'EUR/USD',
      price: 1.08534,
      timestamp: '2026-01-05T10:30:00Z',
    }

    const secondMessage = {
      pair: 'EUR/USD',
      price: 1.08545,
      timestamp: '2026-01-05T10:30:01Z',
    }

    // Wait for handlers to be attached
    await waitFor(() => {
      expect(mockWebSocket.onopen).not.toBeNull()
    })

    act(() => {
      mockWebSocket.onopen!(new Event('open'))
    })

    act(() => {
      mockWebSocket.onmessage!(
        new MessageEvent('message', { data: JSON.stringify(firstMessage) })
      )
    })

    act(() => {
      mockWebSocket.onmessage!(
        new MessageEvent('message', { data: JSON.stringify(secondMessage) })
      )
    })

    await waitFor(() => {
      expect(result.current.rate?.change).toBeCloseTo(0.00011, 5)
    })
  })

  it('limits history to 10 prices', async () => {
    const { result } = renderHook(() => useForexRate())

    // Wait for handlers to be attached
    await waitFor(() => {
      expect(mockWebSocket.onopen).not.toBeNull()
    })

    act(() => {
      mockWebSocket.onopen!(new Event('open'))
    })

    for (let i = 0; i < 15; i++) {
      act(() => {
        mockWebSocket.onmessage!(
          new MessageEvent('message', {
            data: JSON.stringify({
              pair: 'EUR/USD',
              price: 1.08534 + i * 0.0001,
              timestamp: new Date().toISOString(),
            }),
          })
        )
      })
    }

    await waitFor(() => {
      expect(result.current.history.length).toBe(10)
    })
  })

  it('sets error status on WebSocket error', async () => {
    const { result } = renderHook(() => useForexRate())

    // Wait for handlers to be attached
    await waitFor(() => {
      expect(mockWebSocket.onerror).not.toBeNull()
    })

    act(() => {
      mockWebSocket.onerror!(new Event('error'))
    })

    await waitFor(() => {
      expect(result.current.status).toBe(WebSocketStatus.ERROR)
      expect(result.current.error).toBe('Connection error')
    })
  })

  it('closes WebSocket on unmount', async () => {
    const { unmount } = renderHook(() => useForexRate())

    // Wait for WebSocket to be created
    await waitFor(() => {
      expect(global.WebSocket).toHaveBeenCalled()
    })

    unmount()

    expect(mockWebSocket.close).toHaveBeenCalled()
  })
})
