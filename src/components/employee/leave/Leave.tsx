import { useEffect } from 'react'
import { useLeave } from '@src/hooks/useLeave'
import { LeaveForm } from '@src/components/employee/leave/leaveForm/LeaveForm'
import { LeaveStatus } from '@src/components/employee/leave/leaveStatus/LeaveStatus'

export const Leave = () => {
  const { fetchAllLeaveRecord } = useLeave()

  useEffect(() => {
    fetchAllLeaveRecord(`leaves/my-leaves`)
  }, [])

  const handleLeavesData = () => {
    fetchAllLeaveRecord(`leaves/my-leaves`)
  }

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
        </div>
      </div>
    </div>
  )
}
