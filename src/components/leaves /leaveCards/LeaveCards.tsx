import { useAuth } from '@src/hooks'
import { Card } from '@src/components/card/Card'

export const LeaveCards = () => {
  const { user } = useAuth()
  console.log('user', user)
  return (
    <div>
      <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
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
      </div>
    </div>
  )
}
