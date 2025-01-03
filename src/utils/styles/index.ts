import { RefObject } from 'react'

export * from '@src/utils/styles/cn'

export const ripple = (
  e: React.MouseEvent<HTMLButtonElement>,
  btnRef: RefObject<HTMLButtonElement>,
  color: string = 'bg-white/30',
) => {
  const btn = btnRef.current

  if (!btn) return

  const circle = document.createElement('span')
  const diameter = Math.max(btn.clientWidth, btn.clientHeight)
  const radius = diameter / 2
  circle.style.width = circle.style.height = `${diameter}px`
  circle.style.left = `${e.clientX - (btn.offsetLeft + radius)}px`
  circle.style.top = `${e.clientY - (btn.offsetTop + radius)}px`

  circle.classList.add('absolute', 'animate-ripple', 'inset-0', 'scale-0', 'rounded-full', color)

  btn.appendChild(circle)

  setTimeout(() => {
    circle.remove()
  }, 3000)
}

export const getColor = async ({
  colors,
  color,
  variant,
}: {
  colors?: Color
  color?: Color
  variant: Variant
}): Promise<string> => {
  const colorClassName =
    (color || colors) === 'primary' && variant === 'solid' ?
      'bg-primary text-primary-foreground border-primary before:bg-primary hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-opacity-80 active:border-opacity-80'
    : (color || colors) === 'primary' && variant === 'outline' ?
      'bg-transparent text-primary border-primary-interactive before:bg-transparent hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-opacity-80 active:border-opacity-80 hover:text-primary-foreground'
    : (color || colors) === 'primary' && variant === 'flat' ?
      'bg-primary-accent-100 text-primary border-primary-interactive before:bg-primary-accent-100 hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-opacity-80 active:border-opacity-80 hover:text-primary-foreground'
    : (color || colors) === 'secondary' && variant === 'solid' ?
      'bg-secondary text-secondary-foreground border-secondary before:bg-secondary hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-secondary-active active:border-opacity-80'
    : (color || colors) === 'secondary' && variant === 'outline' ?
      'bg-transparent text-secondary border-secondary-interactive before:bg-transparent hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-secondary-active active:border-opacity-80 hover:text-secondary-foreground'
    : (color || colors) === 'secondary' && variant === 'flat' ?
      'bg-secondary-accent-100 text-secondary border-secondary-interactive before:bg-secondary-accent-100 hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-secondary-active active:border-opacity-80 hover:text-secondary-foreground'
    : (color || colors) === 'info' && variant === 'solid' ?
      'bg-info text-info-foreground border-info before:bg-info hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-info-active active:border-opacity-80'
    : (color || colors) === 'info' && variant === 'outline' ?
      'bg-transparent text-info border-info-interactive before:bg-transparent hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-info-active active:border-opacity-80 hover:text-info-foreground'
    : (color || colors) === 'info' && variant === 'flat' ?
      'bg-info-accent-100 text-info border-info-interactive before:bg-info-accent-100 hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-info-active active:border-opacity-80 hover:text-info-foreground'
    : (color || colors) === 'default' && variant === 'solid' ?
      'bg-background-accent-400 text-background-accent-900 border-background-accent-400 before:bg-background-accent-400 hover:before:bg-background-accent-500 hover:bg-background-accent-500 hover:border-background-accent-300 active:before:bg-background-accent-500 active:bg-background-accent-500 active:border-background-accent-300'
    : (color || colors) === 'default' && variant === 'outline' ?
      'bg-transparent text-forground border-divider before:bg-transparent hover:before:bg-background-accent-300 hover:bg-background-accent-300 hover:border-divider active:before:bg-background-accent-300 active:bg-background-accent-300 active:border-divider hover:text-forground'
    : (color || colors) === 'default' && variant === 'flat' ?
      'bg-bg-variant text-forground border-bg-variant before:bg-bg-variant hover:before:bg-background-accent-300 hover:bg-background-accent-300 hover:border-background-accent-100 active:before:bg-background-accent-300 active:bg-background-accent-300 active:border-background-accent-100 hover:text-forground'
    : (color || colors) === 'danger' && variant === 'solid' ?
      'bg-danger text-danger-foreground border-danger before:bg-danger hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-danger-active active:border-opacity-80'
    : (color || colors) === 'danger' && variant === 'outline' ?
      'bg-transparent text-danger border-danger-interactive before:bg-transparent hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-danger-active active:border-opacity-80 hover:text-danger-foreground'
    : (color || colors) === 'danger' && variant === 'flat' ?
      'bg-danger-accent-100 text-danger border-danger-interactive before:bg-danger-accent-100 hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-danger-active active:border-opacity-80 hover:text-danger-foreground'
    : (color || colors) === 'success' && variant === 'solid' ?
      'bg-success text-success-foreground border-success before:bg-success hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-success-active active:border-opacity-80'
    : (color || colors) === 'success' && variant === 'outline' ?
      'bg-transparent text-success border-success-interactive before:bg-transparent hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-success-active active:border-opacity-80 hover:text-success-foreground'
    : (color || colors) === 'success' && variant === 'flat' ?
      'bg-success-accent-100 text-success border-success-interactive before:bg-success-accent-100 hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-success-active active:border-opacity-80 hover:text-success-foreground'
    : (color || colors) === 'warning' && variant === 'solid' ?
      'bg-warning text-warning-foreground border-warning before:bg-warning hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-warning-active active:border-opacity-80'
    : (color || colors) === 'warning' && variant === 'outline' ?
      'bg-transparent text-warning border-warning-interactive before:bg-transparent hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-warning-active active:border-opacity-80 hover:text-warning-foreground'
    : (color || colors) === 'warning' && variant === 'flat' ?
      'bg-warning-accent-100 text-warning border-warning-interactive before:bg-warning-accent-100 hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-warning-active active:border-opacity-80 hover:text-warning-foreground'
    : (color || colors) === 'accent' && variant === 'solid' ?
      'bg-accent text-accent-foreground border-accent before:bg-accent hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-accent-active active:border-opacity-80'
    : (color || colors) === 'accent' && variant === 'outline' ?
      'bg-transparent text-accent border-accent-interactive before:bg-transparent hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-accent-active active:border-opacity-80 hover:text-accent-foreground'
    : (color || colors) === 'accent' && variant === 'flat' ?
      'bg-accent-accent-100 text-accent border-accent-interactive before:bg-accent-accent-100 hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-accent-active active:border-opacity-80 hover:text-accent-foreground'
    : ''

  return colorClassName
}
