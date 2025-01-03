import { useId } from 'react'
import { LayoutGroup } from 'framer-motion'
import { useAuth } from '@src/hooks'
// import { Logo } from '@src/components/logo/logo'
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
    <nav className='flex items-center justify-between gap-4 px-2 py-3.5 md:px-6'>
      <div className='w-full md:hidden'>
        <Button size='xs' onClick={() => setOpen(!open)} color='default'>
          <Icon name='menu' size={22} />
        </Button>
      </div>
      {/* <div className='w-full'>
        <Logo />
      </div> */}
      <div aria-hidden='true' className='flex-1' />
      <Button onClick={handleLogout} shadow='sm' type='submit'>
        Log Out
      </Button>
      <LayoutGroup id={id}>
        <div className='flex items-center gap-3'></div>
        <ThemeToggler />
      </LayoutGroup>
    </nav>
  )
}
