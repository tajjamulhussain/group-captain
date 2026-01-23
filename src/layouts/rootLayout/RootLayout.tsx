import { useEffect, useId, useState, useRef } from 'react'
import { LayoutGroup, motion as M } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { useLeave } from '@src/hooks/useLeave'
import { useTickets } from '@src/hooks/useTickets'
import { useWorkFromHome } from '@src/hooks/useWorkFromHome'
import { type MainRoutes, generateRoutes } from '@src/layouts/rootLayout/generateRoutes'
import { Accounts, admin, employee, hr, manger, msi, msiManger, teamLead, ticketsAdmin } from '@src/layouts/rootLayout/sidebarData'
import { Logo, LogoIcon } from '@src/components/logo/logo'
import { Navbar } from '@src/components/ui/navbar'
import { Sidebar, SidebarBody, SidebarLink } from '@src/components/ui/sidebar'

export function RootLayout() {
  const id = useId()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { user } = useAuth()
  const { fetchAllLeaveRecord } = useLeave()
  const { fetchAllRecord } = useWorkFromHome()
  const { fetchAllTicketsRecord } = useTickets()
  // const a = user?.roles.find((rol) => rol.name === 'manager') && user.department.name === 'MSI'7

  // Use ref to prevent duplicate fetches on re-renders
  const hasFetchedRef = useRef(false)

  useEffect(() => {
    // Only fetch if user is authenticated and we haven't fetched yet
    if (!user || hasFetchedRef.current) {
      return
    }
    
    hasFetchedRef.current = true
    
    // Execute all API calls in parallel (they're async, so they'll run concurrently)
    // Only fetch leaves/history for roles that have permission (admin, hr, manager, team)
    const canViewLeaveHistory = user?.roles.find((rol) => 
      rol.name === 'admin' || 
      rol.name === 'hr' || 
      rol.name === 'manager' || 
      rol.name === 'team'
    )
    if (canViewLeaveHistory) {
      fetchAllLeaveRecord('leaves/history')
    }
    
    // Only fetch work-from-home/history for roles that have permission
    const canViewWfhHistory = user?.roles.find((rol) => 
      rol.name !== 'employee' && 
      rol.name !== 'accounts'
    )
    if (canViewWfhHistory) {
      fetchAllRecord('work-from-home/history')
    }

    // Tickets - all non-employee roles can view
    const canViewTickets = user?.roles.find((rol) => rol.name !== 'employee')
    if (canViewTickets) {
      fetchAllTicketsRecord('tickets')
    }
  }, [user])

  const role =
    user?.roles.find((rol) => rol.name === 'admin') ? admin
    : user?.roles.find((rol) => rol.name === 'employee') ? employee
    : user?.roles.find((rol) => rol.name === 'team') ? teamLead
    : user?.roles.find((rol) => rol.name === 'hr') ? hr
    : user?.roles.find((rol) => rol.name === 'manager') && user.department.name !== 'MSI' ? manger
    : user?.roles.find((rol) => rol.name === 'accounts') ? Accounts
    : user?.roles.find((rol) => rol.name === 'manager') && user.department.name === 'MSI' ? msiManger
    : user?.roles.find((rol) => rol.name === 'tickets_admin') ? ticketsAdmin
    : user?.roles.find((rol) => rol.name === 'msi') ? msi
    : employee

  const sidebarData: MainRoutes[] = generateRoutes(role)

  return (
    <div
      id={`root-layout-${id}`}
      className='mx-auto flex h-dvh w-full flex-1 flex-col bg-background md:flex-row md:overflow-hidden'
    >
      <Sidebar open={open} setOpen={setOpen} animate={false}>
        <SidebarBody>
          <div className='flex flex-1 flex-col overflow-hidden'>
            <div className='w-full'>
              {open ?
                <Logo />
              : <LogoIcon />}
            </div>

            <aside className='flex h-full min-h-0 flex-col items-center pt-10'>
              <div className='flex w-full flex-1 flex-col gap-4 overflow-y-auto overflow-x-hidden scrollbar [&>[data-slot=section]+[data-slot=section]]:mt-8'>
                <LayoutGroup id={id}>
                  {sidebarData?.map((item) => (
                    <SidebarLink
                      key={item.id}
                      link={{
                        label: item.label,
                        href: item.path,
                      }}
                      icon={item.icon}
                      active={pathname === item.path}
                    />
                  ))}
                </LayoutGroup>
              </div>
            </aside>
          </div>
        </SidebarBody>
      </Sidebar>
      <div className='flex flex-1 flex-col'>
        <Navbar open={open} setOpen={setOpen} />

        <M.div
          animate={{
            width: open ? 'calc(100vw - 300px)' : 'calc(100vw - 60px)',
            right: 0,
          }}
          className='relative flex h-full w-full flex-1 flex-col gap-2 overflow-x-hidden overflow-y-scroll rounded-tl-xl border-l border-t border-divider bg-background p-6 shadow-medium scrollbar max-md:hidden'
        >
          <Outlet />
        </M.div>
        <M.div className='relative flex h-full w-full flex-1 flex-col gap-2 overflow-x-hidden border-t border-divider bg-background p-2 scrollbar md:hidden'>
          <Outlet />
        </M.div>
      </div>
    </div>
  )
}
