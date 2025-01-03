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
      'bg-transparent text-primary border-primary-foreground before:bg-transparent hover:before:bg-primary hover:bg-primary hover:border-primary active:before:bg-primary active:bg-primary active:border-primary hover:text-primary-foreground'
    : (color || colors) === 'primary' && variant === 'flat' ?
      'bg-primary-foreground text-primary border-primary-foreground before:bg-primary-foreground hover:before:bg-primary hover:bg-primary hover:border-primary active:before:bg-primary active:bg-primary active:border-primary hover:text-primary-foreground'
    : (color || colors) === 'secondary' && variant === 'solid' ?
      'bg-secondary text-secondary-foreground border-secondary before:bg-secondary hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-secondary-active active:border-opacity-80'
    : (color || colors) === 'secondary' && variant === 'outline' ?
      'bg-transparent text-secondary border-secondary-foreground before:bg-transparent hover:before:bg-secondary hover:bg-secondary hover:border-secondary active:before:bg-secondary active:bg-secondary-active active:border-secondary hover:text-secondary-foreground'
    : (color || colors) === 'secondary' && variant === 'flat' ?
      'bg-secondary-foreground text-secondary border-secondary-foreground before:bg-secondary-foreground hover:before:bg-secondary hover:bg-secondary hover:border-secondary active:before:bg-secondary active:bg-secondary-active active:border-secondary hover:text-secondary-foreground'
    : (color || colors) === 'info' && variant === 'solid' ?
      'bg-info text-info-foreground border-info before:bg-info hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-info-active active:border-opacity-80'
    : (color || colors) === 'info' && variant === 'outline' ?
      'bg-transparent text-info border-info-foreground before:bg-transparent hover:before:bg-info hover:bg-info hover:border-info active:before:bg-info active:bg-info-active active:border-info hover:text-info-foreground'
    : (color || colors) === 'info' && variant === 'flat' ?
      'bg-info-foreground text-info border-info-foreground before:bg-info-foreground hover:before:bg-info hover:bg-info hover:border-info active:before:bg-info active:bg-info-active active:border-info hover:text-info-foreground'
    : (color || colors) === 'danger' && variant === 'solid' ?
      'bg-danger text-danger-foreground border-danger before:bg-danger hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-danger-active active:border-opacity-80'
    : (color || colors) === 'danger' && variant === 'outline' ?
      'bg-transparent text-danger border-danger-foreground before:bg-transparent hover:before:bg-danger hover:bg-danger hover:border-danger active:before:bg-danger active:bg-danger-active active:border-danger hover:text-danger-foreground'
    : (color || colors) === 'danger' && variant === 'flat' ?
      'bg-danger-foreground text-danger border-danger-foreground before:bg-danger-foreground hover:before:bg-danger hover:bg-danger hover:border-danger active:before:bg-danger active:bg-danger-active active:border-danger hover:text-danger-foreground'
    : (color || colors) === 'success' && variant === 'solid' ?
      'bg-success text-success-foreground border-success before:bg-success hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-success-active active:border-opacity-80'
    : (color || colors) === 'success' && variant === 'outline' ?
      'bg-transparent text-success border-success-foreground before:bg-transparent hover:before:bg-success hover:bg-success hover:border-success active:before:bg-success active:bg-success-active active:border-success hover:text-success-foreground'
    : (color || colors) === 'success' && variant === 'flat' ?
      'bg-success-foreground text-success border-success-foreground before:bg-success-foreground hover:before:bg-success hover:bg-success hover:border-success active:before:bg-success active:bg-success-active active:border-success hover:text-success-foreground'
    : (color || colors) === 'warning' && variant === 'solid' ?
      'bg-warning text-warning-foreground border-warning before:bg-warning hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-warning-active active:border-opacity-80'
    : (color || colors) === 'warning' && variant === 'outline' ?
      'bg-transparent text-warning border-warning-foreground before:bg-transparent hover:before:bg-warning hover:bg-warning hover:border-warning active:before:bg-warning active:bg-warning-active active:border-warning hover:text-warning-foreground'
    : (color || colors) === 'warning' && variant === 'flat' ?
      'bg-warning-foreground text-warning border-warning-foreground before:bg-warning-foreground hover:before:bg-warning hover:bg-warning hover:border-warning active:before:bg-warning active:bg-warning-active active:border-warning hover:text-warning-foreground'
    : (color || colors) === 'accent' && variant === 'solid' ?
      'bg-accent text-accent-foreground border-accent before:bg-accent hover:before:bg-opacity-80 hover:bg-opacity-80 hover:border-opacity-80 active:before:bg-opacity-80 active:bg-accent-active active:border-opacity-80'
    : (color || colors) === 'accent' && variant === 'outline' ?
      'bg-transparent text-accent border-accent-foreground before:bg-transparent hover:before:bg-accent hover:bg-accent hover:border-accent active:before:bg-accent active:bg-accent-active active:border-accent hover:text-accent-foreground'
    : (color || colors) === 'accent' && variant === 'flat' ?
      'bg-accent-foreground text-accent border-accent-foreground before:bg-accent-foreground hover:before:bg-accent hover:bg-accent hover:border-accent active:before:bg-accent active:bg-accent-active active:border-accent hover:text-accent-foreground'
    : ''

  return colorClassName
}
