import { useEffect } from 'react'
import { AnimatePresence, motion as M } from 'framer-motion'
import { useSidebar } from '@src/hooks'
import { Button } from '@src/components/ui/button'
import { Icon } from '@src/components/ui/icon'
import { cn } from '@src/utils/styles'

export const Mobile = ({ className, children, ...props }: React.ComponentProps<'div'>) => {
  const { open, setOpen } = useSidebar()
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <div className='md:hidden' {...props}>
      {open && (
        <div
          className='absolute bottom-0 right-0 top-0 z-50 w-[30%] bg-[#111928]/40 backdrop-blur-[1px] backdrop-saturate-[120%]'
          onClick={() => {
            setOpen(false)
          }}
        />
      )}
      <AnimatePresence>
        {open && (
          <M.div
            initial={{ x: '-100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '-100%', opacity: 0 }}
            transition={{
              duration: 0.3,
              ease: 'easeInOut',
            }}
            className={cn('fixed inset-0 z-[100] flex h-full w-[70%] flex-col justify-between bg-background p-3', className)}
          >
            <Button size='xs' variant='flat' onClick={() => setOpen(!open)} className='absolute right-4 top-4 z-50'>
              <Icon name='x' size={22} />
            </Button>
            {children}
          </M.div>
        )}
      </AnimatePresence>
    </div>
  )
}
