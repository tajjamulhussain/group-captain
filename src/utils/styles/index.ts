import { RefObject } from 'react'

export * from '@src/utils/styles/cn'

// export const marqueeAnimation = () => {
//   const marquees: NodeListOf<Element> = document.querySelectorAll('.marquee')
//   marquees.forEach((marquee: Element) => {
//     marquee.setAttribute('data-animated', 'true')
//     const marqueeInner: Element | null = marquee.querySelector('.marquee_inner')
//     if (marqueeInner) {
//       const marqueeContent: Element[] = Array.from(marqueeInner.children)
//       marqueeContent.forEach((item: Element) => {
//         const duplicatedItem: Node | null = item.cloneNode(true)
//         if (duplicatedItem) {
//           ;(duplicatedItem as Element).setAttribute('aria-hidden', 'true')
//           if (marqueeInner) {
//             marqueeInner.appendChild(duplicatedItem)
//           }
//         }
//       })
//     }
//   })
// }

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
      'bg-primary text-primary-contrast border-primary before:bg-primary hover:before:bg-primary-indicator hover:bg-primary-indicator hover:border-primary-indicator active:before:bg-primary-indicator active:bg-primary-indicator active:border-primary-indicator'
    : (color || colors) === 'primary' && variant === 'outline' ?
      'bg-transparent text-primary border-primary-interactive before:bg-transparent hover:before:bg-primary-indicator hover:bg-primary-indicator hover:border-primary-indicator active:before:bg-primary-indicator active:bg-primary-indicator active:border-primary-indicator hover:text-primary-contrast'
    : (color || colors) === 'primary' && variant === 'flat' ?
      'bg-primary-accent-100 text-primary border-primary-interactive before:bg-primary-accent-100 hover:before:bg-primary-indicator hover:bg-primary-indicator hover:border-primary-indicator active:before:bg-primary-indicator active:bg-primary-indicator active:border-primary-indicator hover:text-primary-contrast'
    : (color || colors) === 'secondary' && variant === 'solid' ?
      'bg-secondary text-secondary-contrast border-secondary before:bg-secondary hover:before:bg-secondary-indicator hover:bg-secondary-indicator hover:border-secondary-indicator active:before:bg-secondary-indicator active:bg-secondary-active active:border-secondary-indicator'
    : (color || colors) === 'secondary' && variant === 'outline' ?
      'bg-transparent text-secondary border-secondary-interactive before:bg-transparent hover:before:bg-secondary-indicator hover:bg-secondary-indicator hover:border-secondary-indicator active:before:bg-secondary-indicator active:bg-secondary-active active:border-secondary-indicator hover:text-secondary-contrast'
    : (color || colors) === 'secondary' && variant === 'flat' ?
      'bg-secondary-accent-100 text-secondary border-secondary-interactive before:bg-secondary-accent-100 hover:before:bg-secondary-indicator hover:bg-secondary-indicator hover:border-secondary-indicator active:before:bg-secondary-indicator active:bg-secondary-active active:border-secondary-indicator hover:text-secondary-contrast'
    : (color || colors) === 'info' && variant === 'solid' ?
      'bg-info text-info-contrast border-info before:bg-info hover:before:bg-info-indicator hover:bg-info-indicator hover:border-info-indicator active:before:bg-info-indicator active:bg-info-active active:border-info-indicator'
    : (color || colors) === 'info' && variant === 'outline' ?
      'bg-transparent text-info border-info-interactive before:bg-transparent hover:before:bg-info-indicator hover:bg-info-indicator hover:border-info-indicator active:before:bg-info-indicator active:bg-info-active active:border-info-indicator hover:text-info-contrast'
    : (color || colors) === 'info' && variant === 'flat' ?
      'bg-info-accent-100 text-info border-info-interactive before:bg-info-accent-100 hover:before:bg-info-indicator hover:bg-info-indicator hover:border-info-indicator active:before:bg-info-indicator active:bg-info-active active:border-info-indicator hover:text-info-contrast'
    : (color || colors) === 'default' && variant === 'solid' ?
      'bg-background-accent-400 text-background-accent-900 border-background-accent-400 before:bg-background-accent-400 hover:before:bg-background-accent-500 hover:bg-background-accent-500 hover:border-background-accent-300 active:before:bg-background-accent-500 active:bg-background-accent-500 active:border-background-accent-300'
    : (color || colors) === 'default' && variant === 'outline' ?
      'bg-transparent text-forground border-divider before:bg-transparent hover:before:bg-background-accent-300 hover:bg-background-accent-300 hover:border-divider active:before:bg-background-accent-300 active:bg-background-accent-300 active:border-divider hover:text-forground'
    : (color || colors) === 'default' && variant === 'flat' ?
      'bg-bg-variant text-forground border-bg-variant before:bg-bg-variant hover:before:bg-background-accent-300 hover:bg-background-accent-300 hover:border-background-accent-100 active:before:bg-background-accent-300 active:bg-background-accent-300 active:border-background-accent-100 hover:text-forground'
    : (color || colors) === 'danger' && variant === 'solid' ?
      'bg-danger text-danger-contrast border-danger before:bg-danger hover:before:bg-danger-indicator hover:bg-danger-indicator hover:border-danger-indicator active:before:bg-danger-indicator active:bg-danger-active active:border-danger-indicator'
    : (color || colors) === 'danger' && variant === 'outline' ?
      'bg-transparent text-danger border-danger-interactive before:bg-transparent hover:before:bg-danger-indicator hover:bg-danger-indicator hover:border-danger-indicator active:before:bg-danger-indicator active:bg-danger-active active:border-danger-indicator hover:text-danger-contrast'
    : (color || colors) === 'danger' && variant === 'flat' ?
      'bg-danger-accent-100 text-danger border-danger-interactive before:bg-danger-accent-100 hover:before:bg-danger-indicator hover:bg-danger-indicator hover:border-danger-indicator active:before:bg-danger-indicator active:bg-danger-active active:border-danger-indicator hover:text-danger-contrast'
    : (color || colors) === 'success' && variant === 'solid' ?
      'bg-success text-success-contrast border-success before:bg-success hover:before:bg-success-indicator hover:bg-success-indicator hover:border-success-indicator active:before:bg-success-indicator active:bg-success-active active:border-success-indicator'
    : (color || colors) === 'success' && variant === 'outline' ?
      'bg-transparent text-success border-success-interactive before:bg-transparent hover:before:bg-success-indicator hover:bg-success-indicator hover:border-success-indicator active:before:bg-success-indicator active:bg-success-active active:border-success-indicator hover:text-success-contrast'
    : (color || colors) === 'success' && variant === 'flat' ?
      'bg-success-accent-100 text-success border-success-interactive before:bg-success-accent-100 hover:before:bg-success-indicator hover:bg-success-indicator hover:border-success-indicator active:before:bg-success-indicator active:bg-success-active active:border-success-indicator hover:text-success-contrast'
    : (color || colors) === 'warning' && variant === 'solid' ?
      'bg-warning text-warning-contrast border-warning before:bg-warning hover:before:bg-warning-indicator hover:bg-warning-indicator hover:border-warning-indicator active:before:bg-warning-indicator active:bg-warning-active active:border-warning-indicator'
    : (color || colors) === 'warning' && variant === 'outline' ?
      'bg-transparent text-warning border-warning-interactive before:bg-transparent hover:before:bg-warning-indicator hover:bg-warning-indicator hover:border-warning-indicator active:before:bg-warning-indicator active:bg-warning-active active:border-warning-indicator hover:text-warning-contrast'
    : (color || colors) === 'warning' && variant === 'flat' ?
      'bg-warning-accent-100 text-warning border-warning-interactive before:bg-warning-accent-100 hover:before:bg-warning-indicator hover:bg-warning-indicator hover:border-warning-indicator active:before:bg-warning-indicator active:bg-warning-active active:border-warning-indicator hover:text-warning-contrast'
    : ''

  return colorClassName
}
