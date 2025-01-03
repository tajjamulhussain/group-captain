import { useId } from 'react'
import { LayoutGroup } from 'framer-motion'
import { useAuth } from '@src/hooks'
import { ThemeToggler } from '@src/components/themeToggler/ThemeToggler'
import { Button } from '@src/components/ui/button'
import { Icon } from '@src/components/ui/icon'

interface NavbarProps {
  open: boolean
  setOpen: (open: boolean) => void
}

export const Navbar: React.FC<NavbarProps> = ({ open, setOpen }) => {
  const id = useId()
  const { handleLogout } = useAuth()

  return (
    <nav className='flex items-center justify-between gap-4 px-2 py-3.5 md:pr-6'>
      <div className='w-full md:hidden'>
        <Button size='xs' onClick={() => setOpen(!open)}>
          <Icon name='menu' size={24} />
        </Button>
      </div>
      <Button
        size='xs'
        icon='menu'
        variant='flat'
        color='primary'
        onClick={() => setOpen(!open)}
        className='w-fit p-1.5 max-md:hidden'
      />
      <div aria-hidden='true' className='flex-1' />
      <Button onClick={handleLogout} shadow='sm' size='xs'>
        Log Out
      </Button>
      <LayoutGroup id={id}>
        <div className='flex items-center gap-3'></div>
        <ThemeToggler />
      </LayoutGroup>
    </nav>
  )
}
