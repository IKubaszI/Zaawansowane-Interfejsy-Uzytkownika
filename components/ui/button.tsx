import React, { forwardRef, useState } from 'react'
import { cn } from '../../lib/utils'

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  hoverLabel?: React.ReactNode
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, children, hoverLabel, ...props }, ref) => {
    const [hover, setHover] = useState(false)

    const base = cn(
      'relative inline-flex items-center justify-center overflow-hidden rounded px-4 py-2 transition-colors duration-150',
      className
    )

    if (!hoverLabel) {
      return (
        <button ref={ref} className={base} {...props}>
          {children}
        </button>
      )
    }

    return (
      <button
        ref={ref}
        className={base}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        {...props}
      >
        <span
          className={cn(
            'inline-flex items-center justify-center transition-opacity duration-150 ease-in-out',
            hover ? 'opacity-0' : 'opacity-100'
          )}
        >
          {children}
        </span>
        <span
          aria-hidden={!hover}
          className={cn(
            'absolute inset-0 flex items-center justify-center transition-opacity duration-150 ease-in-out pointer-events-none',
            hover ? 'opacity-100' : 'opacity-0'
          )}
        >
          {hoverLabel}
        </span>
      </button>
    )
  }
)

Button.displayName = 'Button'
export default Button