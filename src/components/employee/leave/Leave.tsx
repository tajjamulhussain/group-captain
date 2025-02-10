import { useEffect } from 'react'
import { useAuth } from '@src/hooks'
import { useLeave } from '@src/hooks/useLeave'
import { LeaveForm } from '@src/components/employee/leave/leaveForm/LeaveForm'
import { LeaveStatus } from '@src/components/employee/leave/leaveStatus/LeaveStatus'

export const Leave = () => {
  const { user } = useAuth()
  const { fetchAllLeaveRecord, myLeaves } = useLeave()

  const adminRole = user?.roles.find((rol) => rol.name === 'admin')
  const employeeRole = user?.roles.find((rol) => rol.name === 'employee')

  useEffect(() => {
    employeeRole && fetchAllLeaveRecord(`leaves/my-leaves`)
  }, [])

  const handleLeavesData = () => {
    adminRole ? fetchAllLeaveRecord(`leaves/history`)
    : employeeRole ? fetchAllLeaveRecord(`leaves/my-leaves`)
    : console.log('leave api not working')
  }
  console.log('my leaves', myLeaves)
  //
  return (
    <div>
      <div className='mt-5 space-y-5'>
        <div className='space-y-4'>
          <h1 className='text-center font-primary text-lg font-bold'> Apply Leave </h1>
          <LeaveForm handleLeavesData={handleLeavesData} />
        </div>
        <div className='space-y-3'>
          {/* for employee leave status table */}
          <LeaveStatus />
          {myLeaves?.length === 0 ?
            <h6 className='text-center text-sm font-bold'> Empty</h6>
          : ''}
        </div>
      </div>
    </div>
  )
}

// const viewLeaveAccess = hasPermission(permissions, 'view:leave')
// const approveLeaveAccess = hasPermission(permissions, 'approve:leave')
// const historyLeaveAccess = hasPermission(permissions, 'history:leave')
//  const deleteRoleAccess = hasPermission(permissions, 'delete:role')
// const rejectLeaveAccess = hasPermission(permissions, 'reject:leave')
//
//   const employeeRole = user?.roles.find((rol) => rol.name === 'employee')
// const applyLeaveAccess = hasPermission(permissions, 'apply:leave')
