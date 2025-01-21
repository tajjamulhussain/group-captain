import { TrendingDown, TrendingUp } from 'lucide-react'
import { useCheckin } from '@src/hooks/useCheckin'
import { Card } from '@src/components/card/Card'

export const Header = () => {
  const { allUsers } = useCheckin()
  const value = Array.isArray(allUsers) ? allUsers.filter((user) => user?.role === 'employee').length : 0
  return (
    <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5'>
      <Card No={value.toLocaleString()} heading='Total employees' percentage='+15%' icon={<TrendingUp />} />
      <Card No='24' heading='Number of leave' percentage='-10%' icon={<TrendingDown />} trendDown={true} />
      <Card No='27' heading='New employees' percentage='+12%' icon={<TrendingUp />} />
      <Card No='80%' heading='Happiness Rate' percentage='-12%' icon={<TrendingDown />} trendDown={true} />
      <Card No='80%' heading='Happiness Rate' percentage='-12%' icon={<TrendingDown />} trendDown={true} />
    </div>
  )
}
