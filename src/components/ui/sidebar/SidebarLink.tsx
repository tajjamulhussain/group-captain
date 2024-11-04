import { motion as M } from 'framer-motion'
import { Link, LinkProps } from 'react-router-dom'
import { Links } from '@src/contexts/sidebarContext'
import { useSidebar } from '@src/hooks'
import { cn } from '@src/utils/styles'
import { Icon } from '../icon'

export const SidebarLink = ({
  link,
  active,
  className,
  ...props
}: {
  link: Links
  active?: boolean
  className?: string
  props?: LinkProps
}) => {
  const { open } = useSidebar()
  return (
    <Link
      to={link.href}
      className={cn(
        'group/sidebar hover:bg-primary-accent-400 shadow-small flex items-center justify-start gap-2 rounded-md px-2 py-2 transition-colors duration-300 ease-in-out',
        className,
        active && open ? 'bg-primary text-primary-contrast hover:text-primary-accessible'
        : active && !open ? 'bg-background-accent-200'
        : '',
      )}
      {...props}
    >
      <Icon name='layout-dashboard' size={20} />

      <M.span
        key={open ? 'animate' : null}
        animate={{
          display: open ? 'inline-block' : 'none',
          opacity: open ? 1 : 0,
        }}
        className='text-primary-contrast group-hover/sidebar:text-primary-accessible font-primary !m-0 inline-block whitespace-pre !p-0 text-base font-semibold transition-all duration-300 ease-in-out group-hover/sidebar:translate-x-2'
      >
        {link.label}
      </M.span>
    </Link>
  )
}
