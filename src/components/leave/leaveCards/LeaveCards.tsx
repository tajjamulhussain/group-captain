import { TrendingDown, TrendingUp } from 'lucide-react'
import { useAuth } from '@src/hooks'
import { Card } from '@src/components/card/Card'

export const LeaveCards = () => {
  const { authenticatedUser } = useAuth()
  const leaveBalance = authenticatedUser.leaveBalance ?? 0
  return (
    <div>
      {/* <h3 className='my-3 text-center font-primary text-lg font-bold'> Leave Form </h3> */}
      <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
        <Card heading='Available Leaves' percentage='+15%' icon={<TrendingUp />} No={20} />
        <Card heading='Used Leaves' percentage='8%' icon={<TrendingUp />} trendDown={true} No={20 - leaveBalance} />
        <Card
          heading='Remaining Leaves'
          percentage='-15%'
          icon={<TrendingDown />}
          trendDown={true}
          No={authenticatedUser.leaveBalance}
        />
      </div>
    </div>
  )
}
