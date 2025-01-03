import { motion as M } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useTheme } from '@src/hooks'
import iconBlack from '/icon-black.png'
import iconWhite from '/icon-white.png'
import logoBlack from '/logo-black.png'
import logoWhite from '/logo-white.png'

export const Logo = () => {
  const { theme } = useTheme()
  return (
    <Link to='/' className='relative z-20 flex items-center px-2 py-1.5'>
      <M.img
        alt='abendsoft-logo'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className='w-full max-w-36 object-cover'
        src={theme === 'dark-theme' ? logoWhite : logoBlack}
      />
    </Link>
  )
}

export const LogoIcon = () => {
  const { theme } = useTheme()
  return (
    <Link to='/' className='relative z-20 flex w-full items-center justify-center'>
      <M.img
        alt='abendsoft-logo'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className='aspect-square w-8 object-cover'
        src={theme === 'dark-theme' ? iconWhite : iconBlack}
      />
    </Link>
  )
}
