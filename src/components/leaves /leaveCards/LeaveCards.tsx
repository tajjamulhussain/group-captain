import { useEffect } from 'react'
import { useAuth } from '@src/hooks'
import { usePerformance } from '@src/hooks/usePerformance'
import { Card } from '@src/components/card/Card'
import OverallPerformance from '@src/components/progressReport/overallPerformance/OverallPerformance'

export const LeaveCards = () => {
  const { user } = useAuth()
  const { PerformanceRecord, fetchAllPerformanceRecord } = usePerformance()

  useEffect(() => {
    fetchAllPerformanceRecord(`progress/${user?.id}`)
  }, [])
  console.log('user', user)
  return (
    <div>
      <div className='grid auto-rows-fr grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
        <Card
          heading='Total Leaves'
          No={20}
          active={true}
          header1='Casual/Sick'
          header2='Annual'
          InActiveEmployees={10}
          activeEmployees={10}
        />
        <Card heading='Used Leaves' No={20 - (Number(user?.casualLeaveBalance) + Number(user?.annualLeaveBalance))} />
        <Card
          heading='Remaining Leaves'
          No={Number(user?.casualLeaveBalance) + Number(user?.annualLeaveBalance)}
          active={true}
          header1='Casual/Sick'
          header2='Annual'
          InActiveEmployees={user?.annualLeaveBalance}
          activeEmployees={user?.casualLeaveBalance}
        />

        <div className='rounded-xl border shadow-md'>
          <div className='grid grid-cols-12'>
            <OverallPerformance score={(PerformanceRecord?.finalScore as number) || 0} />
          </div>
        </div>
      </div>
    </div>
  )
}
