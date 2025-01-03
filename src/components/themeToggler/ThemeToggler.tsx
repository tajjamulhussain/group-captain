import { useId } from 'react'
import { useTheme } from '@src/hooks'
import { Button } from '@src/components/ui/button'

export const ThemeToggler = () => {
  const id = useId()
  const { themeToggler, theme } = useTheme()

  return (
    <Button
      icon={theme === 'light-theme' ? 'sun' : 'moon'}
      id={id}
      size='xs'
      shadow='md'
      variant='flat'
      rounded='full'
      onClick={themeToggler}
    />
  )
}
