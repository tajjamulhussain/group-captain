import { TrendingDown, TrendingUp } from 'lucide-react'
import { useCheckin } from '@src/hooks/useCheckin'
import { Card } from '@src/components/card/Card'

export const Header = () => {
  const { allUsers, leaveData } = useCheckin()
  const value = Array.isArray(allUsers) ? allUsers.filter((user) => user?.role === 'employee').length : 0
  console.log('all users >>>', allUsers)
  return (
    <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4'>
      <Card No={value.toLocaleString()} heading='Total employees' percentage='+15%' icon={<TrendingUp />} active={true} />
      <Card No={leaveData.length} heading='Number of leave' percentage='-10%' icon={<TrendingDown />} trendDown={true} />
      <Card No='27' heading='New employees' percentage='+12%' icon={<TrendingUp />} />
      <Card No='80%' heading='Happiness rate' percentage='-12%' icon={<TrendingDown />} trendDown={true} />
    </div>
  )
}
