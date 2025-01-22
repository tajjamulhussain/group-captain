import { useAuth } from '@src/hooks'
import { Card } from '@src/components/card/Card'

export const LeaveCards = () => {
  const { authenticatedUser } = useAuth()
  const leaveBalance = authenticatedUser.leaveBalance ?? 0
  return (
    <div>
      {/* <h3 className='my-3 text-center font-primary text-lg font-bold'> Leave Form </h3> */}
      <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
        <Card heading='Total Leaves' No={20} />
        <Card heading='Used Leaves' No={20 - leaveBalance} />
        <Card heading='Remaining Leaves' No={authenticatedUser.leaveBalance} />
      </div>
    </div>
  )
}
