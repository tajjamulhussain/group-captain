import { motion as M } from 'framer-motion'
import { Link } from 'react-router-dom'
import logo from '../../../public/logo.svg'

export const Logo = () => {
  return (
    <Link to='/' className='relative z-20 flex items-center'>
      <M.img
        src={logo}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        alt='united-supply-corp-logo'
        className='w-full max-w-24 object-contain'
      />
    </Link>
  )
}
