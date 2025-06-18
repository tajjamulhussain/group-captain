import { AuthProvider } from '@src/contexts/auth/AuthProvider'
import { CelebrationProvider } from '@src/contexts/celebrationContext/CelebrationProvider'
import { CheckinProvider } from '@src/contexts/checkinContext/CheckinProvider'
import { DepartmentProvider } from '@src/contexts/departmentContext/DepartmentProvider'
import { DesignationProvider } from '@src/contexts/designantionContext/DesignationProvider'
import { EmpFeatureProvider } from '@src/contexts/empFeatureContext/EmpFeatureProvider'
import { EodProvider } from '@src/contexts/eodContext/EodProvider'
import { HolidayProvider } from '@src/contexts/holidayContext/HolidayProvider'
import { LeaveProvider } from '@src/contexts/leaveContext/LeaveProvider'
import { MsiProvider } from '@src/contexts/msiContext/MsiProvider'
import { PerformanceProvider } from '@src/contexts/performanceContext/PerformanceProvider'
import { PermissionProvider } from '@src/contexts/permissionContext/permissionProvider'
import { RolesProvider } from '@src/contexts/rolesContext/RolesProvider'
import { TeamProvider } from '@src/contexts/teamsContext/TeamProvider'
import { TicketsProvider } from '@src/contexts/ticketsContext/TicketsProvider'
import { WorkFromHomeProvider } from '@src/contexts/workFromHomeContext/WorkFromHomeProvider'
import { BaseLayout } from '@src/layouts/BaseLayout'
import { ScrollToTop } from '@src/components/scrollToTop'

export default function layout() {
  return (
    <AuthProvider>
      <WorkFromHomeProvider>
        <CheckinProvider>
          <LeaveProvider>
            <DepartmentProvider>
              <PermissionProvider>
                <RolesProvider>
                  <DesignationProvider>
                    <TeamProvider>
                      <MsiProvider>
                        <EodProvider>
                          <EmpFeatureProvider>
                            <HolidayProvider>
                              <CelebrationProvider>
                                <TicketsProvider>
                                  <PerformanceProvider>
                                    <ScrollToTop />
                                    <BaseLayout />
                                  </PerformanceProvider>
                                </TicketsProvider>
                              </CelebrationProvider>
                            </HolidayProvider>
                          </EmpFeatureProvider>
                        </EodProvider>
                      </MsiProvider>
                    </TeamProvider>
                  </DesignationProvider>
                </RolesProvider>
              </PermissionProvider>
            </DepartmentProvider>
          </LeaveProvider>
        </CheckinProvider>
      </WorkFromHomeProvider>
    </AuthProvider>
  )
}
