import { AuthProvider } from '@src/contexts/auth/AuthProvider'
import { CheckinProvider } from '@src/contexts/checkinContext/CheckinProvider'
import { DepartmentProvider } from '@src/contexts/departmentContext/DepartmentProvider'
import { DesignationProvider } from '@src/contexts/designantionContext/DesignationProvider'
import { LeaveProvider } from '@src/contexts/leaveContext/LeaveProvider'
import { PermissionProvider } from '@src/contexts/permissionContext/permissionProvider'
import { RolesProvider } from '@src/contexts/rolesContext/RolesProvider'
import { RolesTeamLeadProvider } from '@src/contexts/rolesTeamLeadContext/RolesTeamLeadProvider'
import { TeamProvider } from '@src/contexts/teamsContext/TeamProvider'
import { BaseLayout } from '@src/layouts/BaseLayout'
import { ScrollToTop } from '@src/components/scrollToTop'

export default function layout() {
  return (
    <AuthProvider>
      <CheckinProvider>
        <LeaveProvider>
          <DepartmentProvider>
            <PermissionProvider>
              <RolesProvider>
                <DesignationProvider>
                  <TeamProvider>
                    <RolesTeamLeadProvider>
                      <ScrollToTop />
                      <BaseLayout />
                    </RolesTeamLeadProvider>
                  </TeamProvider>
                </DesignationProvider>
              </RolesProvider>
            </PermissionProvider>
          </DepartmentProvider>
        </LeaveProvider>
      </CheckinProvider>
    </AuthProvider>
  )
}
