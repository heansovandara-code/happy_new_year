import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type CinematicButtonProps = {
  children: ReactNode
  onClick?: () => void
  className?: string
  disabled?: boolean
}

export function CinematicButton({
  children,
  onClick,
  className = '',
  disabled = false,
}: CinematicButtonProps) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: disabled ? 1 : 1.04 }}
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      className={`silver-button silver-button-pulse ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </motion.button>
  )
}
