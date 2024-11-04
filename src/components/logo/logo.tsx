import { motion as M } from 'framer-motion'
import { Link } from 'react-router-dom'

export const Logo = () => {
  return (
    <Link to='/' className='text-bacbg-background-accessible relative z-20 flex items-center space-x-2 py-1 font-primary'>
      <div className='bg-background-accessible h-5 w-6 flex-shrink-0 rounded-bl-sm rounded-br-lg rounded-tl-lg rounded-tr-sm' />
      <M.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className='text-bacbg-background-accessible whitespace-pre font-semibold'
      >
        Logo
      </M.span>
    </Link>
  )
}
export const LogoIcon = () => {
  return (
    <Link to='/' className='text-bacbg-background-accessible relative z-20 flex items-center space-x-2 py-1 font-primary'>
      <div className='bg-background-accessible h-5 w-6 flex-shrink-0 rounded-bl-sm rounded-br-lg rounded-tl-lg rounded-tr-sm' />
    </Link>
  )
}
