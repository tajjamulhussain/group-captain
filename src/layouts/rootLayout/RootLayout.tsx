import { useId, useState } from 'react'
import { LayoutGroup } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'
import { Button } from '@src/components/ui/button'
import { Icon } from '@src/components/ui/icon'
import { Navbar } from '@src/components/ui/navbar'
import { Sidebar, SidebarBody, SidebarLink } from '@src/components/ui/sidebar'

export function RootLayout() {
  const id = useId()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  return (
    <div
      id={`root-layout-${id}`}
      className='bg-background mx-auto flex h-dvh w-full flex-1 flex-col md:flex-row md:overflow-hidden'
    >
      <Sidebar open={open} setOpen={setOpen} animate={false}>
        <SidebarBody>
          <div className='flex flex-1 flex-col overflow-hidden'>
            <Button size='xs' color='default' variant='flat' onClick={() => setOpen(!open)} className='w-fit max-md:hidden'>
              <Icon name='chevron-left' className={`transition-all duration-300 ease-in-out ${open && 'rotate-180'}`} size={22} />
            </Button>

            <aside className='flex h-full min-h-0 flex-col pt-10'>
              <div className='scrollbar flex flex-1 flex-col overflow-y-auto overflow-x-hidden [&>[data-slot=section]+[data-slot=section]]:mt-8'>
                <LayoutGroup id={id}>
                  <SidebarLink
                    link={{
                      label: 'Dashboard',
                      href: '/',
                    }}
                    active={pathname === '/'}
                  />
                </LayoutGroup>
              </div>
            </aside>
          </div>
        </SidebarBody>
      </Sidebar>
      <div className='flex flex-1 flex-col'>
        <Navbar open={open} setOpen={setOpen} />
        <div className='scrollbar border-divider-200 bg-background md:shadow-small flex h-full w-full flex-1 flex-col gap-2 border-t p-2 md:overflow-y-scroll md:rounded-tl-xl md:border-l md:p-10'>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
