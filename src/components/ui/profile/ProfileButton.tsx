import { useId } from 'react'
import { Button, ButtonProps } from '@src/components/ui/button'
import { cn } from '@src/utils/styles'

export const ProfileButton = ({
  icon,
  className,
  size = 'xs',
  fullWidth = true,
  variant = 'outline',
  ...rest
}: ButtonProps<'button'>) => {
  const id = useId()

  return (
    <Button
      icon={icon}
      size={size}
      variant={variant}
      id={`profile-${id}`}
      fullWidth={fullWidth}
      className={cn(
        'justify-start hover:border-content2 hover:bg-content2 hover:text-content2-foreground hover:before:bg-content2 active:border-content2 active:bg-content2 active:before:bg-content2',
        className,
      )}
      {...rest}
    />
  )
}
