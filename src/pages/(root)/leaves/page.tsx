import { LeaveTable } from '@src/components/admin/leaveTable/LeaveTable'
import { Leave } from '@src/components/employee/leave/Leave'
import { hasPermission } from '@src/utils/validations/hasPermission'

export const meta = {
  roles: ['admin', 'employee', 'team_lead'],
}

const page = ({ permissions }: PageProps) => {
  const applyLeaveAccess = hasPermission(permissions, 'apply:leave')
  // const viewLeaveAccess = hasPermission(permissions, 'view:leave')
  // const approveLeaveAccess = hasPermission(permissions, 'approve:leave')
  // const historyLeaveAccess = hasPermission(permissions, 'history:leave')
  const rejectLeaveAccess = hasPermission(permissions, 'reject:leave')

  return (
    <>
      {/* for admin */}

      {(applyLeaveAccess || rejectLeaveAccess) && <LeaveTable />}
      {/* for employee leave apply and leave status */}
      {applyLeaveAccess && <Leave />}
    </>
  )
}

export default page
