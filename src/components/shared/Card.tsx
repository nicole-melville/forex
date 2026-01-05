import { ReactNode, memo } from 'react'
import './Card.css'

interface CardProps {
  children: ReactNode
  className?: string
}

export const Card = memo(({ children, className = '' }: CardProps) => {
  return <div className={`card ${className}`}>{children}</div>
})
