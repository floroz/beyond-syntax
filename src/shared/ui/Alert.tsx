import type { ReactNode } from 'react'
import './alert.css'

type AlertProps = {
  children: ReactNode
  className?: string
  role?: 'alert' | 'status'
  'aria-live'?: 'polite'
}

// A result inside an existing live region inherits its announcement behavior.
export function Alert({ children, className, role, 'aria-live': live }: AlertProps) {
  return (
    <div
      className={className ? 'ui-alert ' + className : 'ui-alert'}
      role={role}
      aria-live={live}
      aria-atomic={role || live ? true : undefined}
    >
      {children}
    </div>
  )
}
