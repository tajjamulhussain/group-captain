import { router } from '@src/router/router'
import { RouterProvider } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { CheckinProvider } from '@src/contexts/checkinContext/CheckinProvider'
import { DepartmentProvider } from '@src/contexts/departmentContext/DepartmentProvider'
import { DesignationProvider } from '@src/contexts/designantionContext/DesignationProvider'
import { LeaveProvider } from '@src/contexts/leaveContext/LeaveProvider'
import { PermissionProvider } from '@src/contexts/permissionContext/permissionProvider'
import { RolesProvider } from '@src/contexts/rolesContext/RolesProvider'
import { RolesTeamLeadProvider } from '@src/contexts/rolesTeamLeadContext/RolesTeamLeadProvider'
import { SidebarProvider } from '@src/contexts/sidebarContext/SidebarProvider'
import { TeamProvider } from '@src/contexts/teamsContext/TeamProvider'
import { ThemeProvider } from '@src/contexts/themeContext'
import { useRouter } from '@src/hooks'
import { ErrorBoundary } from '@src/utils/shared/ErrorBoundary'
import '@src/assets/styles/index.css'

export const App = () => {
  const pagesRaw = import.meta.glob('./pages/**/!(*.test.[jt]sx)*.([jt]sx)', {
    eager: true,
  })

  const pages: Pages = Object.fromEntries(Object.entries(pagesRaw).map(([key, module]) => [key, module as PageModule]))
  const routes = useRouter(pages)
  const routerInstance = router(routes)

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <SidebarProvider>
          <CheckinProvider>
            <LeaveProvider>
              <DepartmentProvider>
                <PermissionProvider>
                  <RolesProvider>
                    <DesignationProvider>
                      <TeamProvider>
                        <RolesTeamLeadProvider>
                          <RouterProvider router={routerInstance} />
                        </RolesTeamLeadProvider>
                      </TeamProvider>
                    </DesignationProvider>
                  </RolesProvider>
                </PermissionProvider>
              </DepartmentProvider>
              <ToastContainer />
            </LeaveProvider>
          </CheckinProvider>
        </SidebarProvider>
      </ThemeProvider>
    </ErrorBoundary>
  )
}
