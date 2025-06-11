import { useEffect } from 'react'
import 'react-toastify/dist/ReactToastify.css'
import { useAuth } from '@src/hooks'
import { usePerformance } from '@src/hooks/usePerformance'
import { Celebration } from '@src/components/homepage/celebration/celebration'
import { WhosOut } from '@src/components/homepage/whosOut/whosOut'
import { LeaveCards } from '@src/components/leaves /leaveCards/LeaveCards'
import OverallPerformance from '@src/components/progressReport/overallPerformance/OverallPerformance'
import { CheckInCheckOut } from '@src/components/userHomePage/checkInCheckOut/CheckInCheckOut'
import { UserTable } from '@src/components/userHomePage/userTable/UserTable'

export const UserHomePage = () => {
  const { user } = useAuth()
  const { PerformanceRecord, fetchAllPerformanceRecord } = usePerformance()
  useEffect(() => {
    fetchAllPerformanceRecord(`progress/${user?.id}`)
  }, [])

  return (
    <div className='space-y-10'>
      <div className='space-y-10'>
        <LeaveCards />
        <CheckInCheckOut />
        <div className='grid grid-cols-12 gap-6'>
          <Celebration />
          <WhosOut />
        </div>
        <div className='grid grid-cols-12 gap-8 sm:gap-3'>
          <div className='col-span-12 w-full space-y-4 rounded-lg border p-5 shadow-lg sm:col-span-6 sm:col-start-4'>
            <OverallPerformance score={(PerformanceRecord?.finalScore as number) || 0} />
          </div>
        </div>
      </div>
      <UserTable />
    </div>
  )
}
