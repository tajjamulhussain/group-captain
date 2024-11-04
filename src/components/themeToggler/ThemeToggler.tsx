import { useId } from 'react'
import { useTheme } from '@src/hooks'
import { Icon } from '@src/components/ui/icon'
import { Button } from '../ui/button'

export const ThemeToggler = () => {
  const id = useId()
  const { themeToggler, theme } = useTheme()

  return (
    <Button shadow='sm' id={id} variant='flat' color='default' size='xs' rounded='full' onClick={themeToggler}>
      <Icon name={theme === 'light' ? 'sun' : 'moon'} size={20} />
    </Button>
  )
}
