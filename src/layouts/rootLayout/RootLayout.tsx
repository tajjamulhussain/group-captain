import { useId, useState } from 'react'
import { LayoutGroup, motion as M } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'
import { PageTransition } from '@src/components/animations'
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
      className='mx-auto flex h-dvh w-full flex-1 flex-col bg-background md:flex-row md:overflow-hidden'
    >
      <Sidebar open={open} setOpen={setOpen} animate={false}>
        <SidebarBody>
          <div className='flex flex-1 flex-col overflow-hidden'>
            <Button size='xs' color='default' variant='flat' onClick={() => setOpen(!open)} className='w-fit max-md:hidden'>
              <Icon
                size={22}
                name='panel-left-open'
                className={`transition-all duration-300 ease-in-out ${open && 'rotate-180'}`}
              />
            </Button>

            <aside className='flex h-full min-h-0 flex-col items-center pt-10'>
              <div className='scrollbar flex w-full flex-1 flex-col gap-4 overflow-y-auto overflow-x-hidden [&>[data-slot=section]+[data-slot=section]]:mt-8'>
                <LayoutGroup id={id}>
                  <SidebarLink
                    link={{
                      label: 'Customer Address',
                      href: '/',
                    }}
                    icon='user'
                    active={pathname === '/'}
                  />
                  <SidebarLink
                    link={{
                      label: 'Vendors',
                      href: '/vendors',
                    }}
                    icon='notebook-tabs'
                    active={pathname === '/vendors'}
                  />
                  <SidebarLink
                    link={{
                      label: 'Vendors Base Costs',
                      href: '/vendors-base-costs',
                    }}
                    icon='chart-candlestick'
                    active={pathname === '/vendors-base-costs'}
                  />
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
          className='scrollbar relative flex h-full w-full flex-1 flex-col gap-2 overflow-x-hidden border-t border-divider-200 bg-background p-2 max-md:hidden md:overflow-y-scroll md:rounded-tl-xl md:border-l md:p-6 md:shadow-small'
        >
          <PageTransition>
            <Outlet />
          </PageTransition>
        </M.div>
        <M.div className='scrollbar relative flex h-full w-full flex-1 flex-col gap-2 overflow-x-hidden border-t border-divider-200 bg-background p-2 md:hidden md:overflow-y-scroll md:rounded-tl-xl md:border-l md:p-6 md:shadow-small'>
          <PageTransition>
            <Outlet />
          </PageTransition>
        </M.div>
      </div>
    </div>
  )
}
