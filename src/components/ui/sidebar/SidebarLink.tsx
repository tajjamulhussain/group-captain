import { motion as M } from 'framer-motion'
import dynamicIconImports from 'lucide-react/dynamicIconImports'
import { Link, LinkProps } from 'react-router-dom'
import { Links } from '@src/contexts/sidebarContext'
import { useSidebar } from '@src/hooks'
import { Icon } from '@src/components/ui/icon'
import { cn } from '@src/utils/styles'

export const SidebarLink = ({
  link,
  active,
  className,
  icon,
  ...props
}: {
  link: Links
  active?: boolean
  className?: string
  props?: LinkProps
  icon?: keyof typeof dynamicIconImports
}) => {
  const { open } = useSidebar()

  return (
    <Link
      to={link.href}
      className={cn(
        'group/sidebar flex items-center justify-start gap-2 rounded-md bg-bg-variant p-2.5 text-forground shadow-small transition-all duration-300 ease-in-out hover:bg-primary-accent-400',
        className,
        active && open ? 'bg-primary text-primary-contrast hover:text-primary-accessible'
        : active && !open ? 'bg-background-accent-200'
        : '',
        open ? 'w-full' : 'w-fit',
      )}
      {...props}
    >
      {icon && <Icon name={icon} size={20} />}

      <M.span
        initial={{ opacity: 0, x: -10 }}
        animate={{
          opacity: open ? 1 : 0,
          x: open ? 0 : -10,
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className={cn(
          'inline-block whitespace-pre font-primary text-sm font-semibold transition-all duration-300 ease-in-out',
          open ? 'block' : 'hidden',
        )}
      >
        {link.label}
      </M.span>
    </Link>
  )
}
