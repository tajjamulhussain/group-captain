import { useEffect } from 'react'
import { determineRole } from '@src/constants/determineRole'
import { useAuth } from '@src/hooks'
import { useLeave } from '@src/hooks/useLeave'
import { LeaveForm } from '@src/components/employee/leave/leaveForm/LeaveForm'
import { LeaveStatus } from '@src/components/employee/leave/leaveStatus/LeaveStatus'

export const Leave = () => {
  const { authenticatedUser } = useAuth()
  const { fetchAllLeaveRecord, myLeaves } = useLeave()

  const role = determineRole(authenticatedUser.roles || [])

  useEffect(() => {
    role !== 'admin' && fetchAllLeaveRecord(`leaves/my-leaves`)
  }, [])

  const handleLeavesData = () => {
    role === 'admin' ? fetchAllLeaveRecord(`leaves/history`)
    : role !== 'admin' ? fetchAllLeaveRecord(`leaves/my-leaves`)
    : console.log('leave api not working')
  }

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
