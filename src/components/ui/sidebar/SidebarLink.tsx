import { motion as M } from 'framer-motion'
import dynamicIconImports from 'lucide-react/dynamicIconImports'
import { Link, LinkProps } from 'react-router-dom'
import { Links } from '@src/contexts/sidebarContext'
import { useSidebar } from '@src/hooks'
import { Button } from '@src/components/ui/button'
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
    <Button
      size='xs'
      as={Link}
      icon={icon}
      to={link.href}
      fullWidth={open}
      className={cn('group/sidebar', className, open ? 'justify-start' : 'justify-center')}
      {...props}
    >
      {open && (
        <M.span
          initial={{ opacity: 0, x: -10 }}
          animate={{
            opacity: open ? 1 : 0,
            x: open ? 0 : -10,
          }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className={cn('inline-block whitespace-pre transition-all duration-300 ease-in-out', open ? 'block' : 'hidden')}
        >
          {link.label}
        </M.span>
      )}
    </Button>
  )
}
