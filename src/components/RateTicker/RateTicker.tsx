import { useForexRate } from '../../hooks/useForexRate'
import { WebSocketStatus } from '../../types'
import { formatCurrency, formatTimestamp } from '../../utils/validators'
import { Card } from '../shared/Card'
import './RateTicker.css'

const Sparkline = ({ data }: { data: number[] }) => {
  // Filter out invalid numbers
  const cleanData = data.filter(v => typeof v === 'number' && !isNaN(v))
  if (cleanData.length < 2) return null

  const min = Math.min(...cleanData)
  const max = Math.max(...cleanData)
  const range = max - min || 1

  const points = cleanData
    .map((value, i) => {
      const x = (i / (cleanData.length - 1)) * 100
      const y = 100 - ((value - min) / range) * 100
      return `${x},${y}`
    })
    .join(' ')

  return (
    <svg
      className="sparkline"
      viewBox="0 0 100 30"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

const StatusBadge = ({ status }: { status: WebSocketStatus }) => {
  const statusConfig = {
    [WebSocketStatus.CONNECTED]: { label: 'Live', className: 'connected' },
    [WebSocketStatus.CONNECTING]: {
      label: 'Connecting...',
      className: 'connecting',
    },
    [WebSocketStatus.DISCONNECTED]: {
      label: 'Reconnecting...',
      className: 'disconnected',
    },
    [WebSocketStatus.ERROR]: { label: 'Error', className: 'error' },
  }

  const config = statusConfig[status]

  return (
    <span
      className={`status-badge status-badge--${config.className}`}
      role="status"
      aria-live="polite"
    >
      <span className="status-badge__dot" aria-hidden="true" />
      {config.label}
    </span>
  )
}

export const RateTicker = () => {
  const { rate, status, history, error } = useForexRate()

  const isPositiveChange = rate && rate.change && rate.change > 0
  const isNegativeChange = rate && rate.change && rate.change < 0

  return (
    <Card className="rate-ticker">
      <div className="rate-ticker__header">
        <div>
          <h2 className="rate-ticker__title">EUR/USD</h2>
          <p className="rate-ticker__subtitle">Live Exchange Rate</p>
          {rate && (
            <div className="rate-ticker__meta">
              <span className="rate-ticker__timestamp">
                Last updated: {formatTimestamp(rate.timestamp)}
              </span>
            </div>
          )}
        </div>
        <StatusBadge status={status} />
      </div>

      <div className="rate-ticker__content">
        {error ? (
          <div className="rate-ticker__error" role="alert">
            <span aria-hidden="true">⚠</span>
            {error}
          </div>
        ) : rate ? (
          <>
            <div className="rate-ticker__price">
              <span
                className={`rate-ticker__value ${
                  isPositiveChange
                    ? 'rate-ticker__value--up'
                    : isNegativeChange
                      ? 'rate-ticker__value--down'
                      : ''
                }`}
              >
                {typeof rate.price === 'number' && !isNaN(rate.price)
                  ? formatCurrency(rate.price)
                  : 'N/A'}
                {rate.change !== undefined && rate.change !== 0 && (
                  <span
                    className="rate-ticker__change"
                    aria-label={`Change: ${rate.change > 0 ? 'up' : 'down'} ${Math.abs(rate.change).toFixed(5)}`}
                  >
                    {rate.change > 0 ? '↑' : '↓'}
                  </span>
                )}
              </span>
            </div>

            {history.length > 1 && (
              <div
                className={`rate-ticker__sparkline ${
                  isPositiveChange
                    ? 'rate-ticker__sparkline--up'
                    : isNegativeChange
                      ? 'rate-ticker__sparkline--down'
                      : ''
                }`}
              >
                <Sparkline data={history} />
              </div>
            )}
          </>
        ) : (
          <div className="rate-ticker__loading">
            <div className="rate-ticker__spinner" aria-label="Loading..." />
            <span>Waiting for data...</span>
          </div>
        )}
      </div>

    </Card>
  )
}
