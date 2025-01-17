import { TrendingDown, TrendingUp } from 'lucide-react'
import { Card } from '@src/components/card/Card'

export const LeaveCards = () => {
  return (
    <div>
      <h3 className='my-3 text-center font-primary text-lg font-bold'> Leave Form </h3>
      <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
        <Card heading='Available Leaves' percentage='+15%' icon={<TrendingUp />} No='23' />
        <Card heading='Used Leaves' percentage='8%' icon={<TrendingUp />} trendDown={true} No='12' />
        <Card heading='Remaining Leaves' percentage='-15%' icon={<TrendingDown />} trendDown={true} No='11' />
      </div>
    </div>
  )
}
