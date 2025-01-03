import { ReactNode } from 'react'
import { AnimatePresence, motion as M } from 'framer-motion'
import { Divider } from '@src/components/ui/divider'

interface ProfileBodyProps {
  open: boolean
  email: string
  children: ReactNode
}

export const ProfileBody: React.FC<ProfileBodyProps> = ({ children, email, open }) => {
  return (
    <AnimatePresence>
      {open && (
        <M.div
          role='menu'
          aria-orientation='vertical'
          aria-labelledby='profileDropdown'
          className='bg-content1 absolute right-0 top-full z-50 mt-2 min-w-60 max-w-60 overflow-hidden rounded-md border border-divider shadow-medium'
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          <div className='w-full space-y-0.5 p-1'>
            <p className='mx-auto w-full max-w-52 truncate py-2 text-center text-xs font-medium'>{email}</p>
            <Divider />
            {children}
          </div>
        </M.div>
      )}
    </AnimatePresence>
  )
}
