import { ComponentPropsWithoutRef, ElementType } from 'react'
import { Button, ButtonProps } from '@src/components/ui/button'
import { cn } from '@src/utils/styles'

export const ProfileButton = <T extends ElementType = 'button'>({
  size = 'xs',
  fullWidth = true,
  icon,
  variant = 'outline',
  className,
}: ButtonProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof ButtonProps<T>>) => {
  return (
    <Button
      icon={icon}
      size={size}
      fullWidth={fullWidth}
      variant={variant}
      className={cn(
        'hover:bg-content2 hover:before:bg-content2 hover:border-content2 hover:text-content2-foreground justify-start',
        className,
      )}
    >
      My Profile
    </Button>
  )
}
