import { Button as SdkButton, type ButtonProps as SdkButtonProps } from '@ui-sdk/react/button'
import './button.css'

const variants = {
  plain: '',
  primary: 'button small',
  outline: 'ui-outline-button',
  icon: 'icon-btn',
  text: 'text-link',
}

type ButtonProps = Omit<SdkButtonProps, 'className'> & {
  variant?: keyof typeof variants
  className?: string
}

export function Button({ variant = 'plain', className, ...props }: ButtonProps) {
  const classes = [variants[variant], className].filter(Boolean).join(' ')
  return <SdkButton {...props} className={classes || undefined} />
}
