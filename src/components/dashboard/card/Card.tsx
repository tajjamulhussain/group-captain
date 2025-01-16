// import { TrendingUp } from 'lucide-react';

interface cardPropsType {
  heading: string
  No: string
  icon: React.ReactNode
  percentage: string
  trendDown?: boolean
}
export const Card = ({ heading, No, icon, percentage, trendDown }: cardPropsType) => {
  return (
    <div className='rounded-xl border shadow-md'>
      <div className='space-y-2 p-8'>
        <h4 className='text-md font-primary font-bold'> {heading} </h4>
        <div className='flex justify-between'>
          <h3 className='font-primary text-3xl font-extrabold'>{No}</h3>
          <div className={`flex gap-4 ${trendDown ? 'font-extrabold text-green-600' : 'text-green-400'}`}>
            {icon}
            <p> {percentage} </p>
          </div>
        </div>
      </div>
    </div>
  )
}
