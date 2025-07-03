import { motion as M } from 'framer-motion'
import dynamicIconImports from 'lucide-react/dynamicIconImports'
import { Link, LinkProps } from 'react-router-dom'
import { Links } from '@src/contexts/sidebarContext'
import { useAuth, useSidebar } from '@src/hooks'
import { useLeave } from '@src/hooks/useLeave'
import { useTickets } from '@src/hooks/useTickets'
import { useWorkFromHome } from '@src/hooks/useWorkFromHome'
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
  const { user } = useAuth()
  const { open } = useSidebar()
  const { leaveHistory } = useLeave()
  const { wfhHistory } = useWorkFromHome()
  const { ticketsHistory, ticketsRead } = useTickets()

  // toast.success('Click to dismiss me', {
  //   autoClose: false, // ✅ Don't auto-dismiss
  //   closeOnClick: true, // ✅ Allow user to close it on click
  //   closeButton: true, // ✅ Show close "X" button
  // })

  const role =
    user?.roles[0].name === 'admin' ||
    user?.roles[0].name === 'team' ||
    user?.roles[0].name === 'manager' ||
    user?.roles[0].name === 'hr'

  const leavesCount = leaveHistory?.filter((leave) => leave.status === 'pending')
  const WfhCount = wfhHistory?.filter((wfh) => wfh.status === 'pending')
  const ticketsCount = ticketsHistory?.filter((ticket) => ticket.status === 'New')
  console.log('ticketsRead', ticketsRead)
  function addSpaceBeforeCapital(str: string) {
    return str.replace(/([A-Z])/g, ' $1')
  }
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
        <div className='flex w-full justify-between'>
          <M.span
            initial={{ opacity: 0, x: -10 }}
            animate={{
              opacity: open ? 1 : 0,
              x: open ? 0 : -10,
            }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className={cn('inline-block whitespace-pre transition-all duration-300 ease-in-out', open ? 'block' : 'hidden')}
          >
            {link.label.toLowerCase() === 'msi' ?
              link.label.toUpperCase()
            : link.label === 'WfhApproval' ?
              'WFH Approval'
            : link.label === 'WfhRequest' ?
              'WFH Request'
            : link.label === 'Eod' ?
              'EOD'
            : addSpaceBeforeCapital(link.label)}
          </M.span>
          {link.label === 'LeavesApproval' && role && leavesCount?.length > 0 && (
            <h1 className='rounded-full px-2 font-mono text-sm'>{leavesCount?.length}</h1>
          )}
          {link.label === 'WfhApproval' && role && WfhCount?.length > 0 && (
            <h1 className='rounded-full px-2 font-mono text-sm'>{WfhCount?.length}</h1>
          )}
          {link.label === 'TicketsManagement' && role && ticketsCount?.length > 0 && (
            <h1 className='rounded-full px-2 font-mono text-sm'>{ticketsCount?.length}</h1>
          )}
        </div>
      )}
    </Button>
  )
}
