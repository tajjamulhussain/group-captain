// import { TrendingDown, TrendingUp } from 'lucide-react'
// import { Card } from '@src/components/dashboard/card/Card'
// import { WorkFormat } from '@src/components/dashboard/workFormat/WorkFormat'

export const Dashboard = () => {
  return (
    <>
      <div className='space-y-5'>
        <h1>dashboard</h1>
        {/* <div className='grid grid-cols-4 gap-5'>
          <Card No='352' heading='Total employees' percentage='+15%' icon={<TrendingUp />} />
          <Card No='24' heading='Number of leave' percentage='-10%' icon={<TrendingDown />} trendDown={true} />
          <Card No='27' heading='New employees' percentage='+12%' icon={<TrendingUp />} />
          <Card No='80%' heading='Happiness Rate' percentage='-12%' icon={<TrendingDown />} trendDown={true} />
        </div> */}
        {/* working format */}
        {/* <div>
          <WorkFormat />
        </div> */}
      </div>
    </>
  )
}
