import type { ButtonHTMLAttributes } from 'react'
import Icon from './Icon'
import type { IconName } from './Icon'

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: IconName
  label: string
  size?: number
}

export default function IconButton({ icon, label, size = 20, className, ...buttonProps }: IconButtonProps) {
  return (
    <button {...buttonProps} type={buttonProps.type ?? 'button'} className={className} aria-label={label} title={label}>
      <Icon name={icon} size={size} />
    </button>
  )
}
