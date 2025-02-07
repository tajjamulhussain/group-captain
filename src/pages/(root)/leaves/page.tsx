import { LeaveTable } from '@src/components/admin/leaveTable/LeaveTable'
// import { Leave } from '@src/components/employee/leave/Leave'
import { hasPermission } from '@src/utils/validations/hasPermission'

export const meta = {
  roles: ['admin', 'employee', 'team_lead'],
}

const page = ({ permissions }: PageProps) => {
  const applyLeaveAccess = hasPermission(permissions, 'apply:leave')
  // const viewLeaveAccess = hasPermission(permissions, 'view:leave')
  // const approveLeaveAccess = hasPermission(permissions, 'approve:leave')
  // const historyLeaveAccess = hasPermission(permissions, 'history:leave')
  //  const deleteRoleAccess = hasPermission(permissions, 'delete:role')
  const rejectLeaveAccess = hasPermission(permissions, 'reject:leave')

  console.log('permissions', permissions)
  return (
    <>
      {(applyLeaveAccess || rejectLeaveAccess) && <LeaveTable />}
      {/* {applyLeaveAccess && <Leave />} */}
    </>
  )
}

export default page
