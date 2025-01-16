import { ChevronDown } from 'lucide-react'
import { Chart } from '@src/components/dashboard/employement/chart/Chart'

export const Employement = () => {
  return (
    <div className='col-span-12 w-full rounded-lg border p-5 shadow-lg sm:col-span-6'>
      <div className='flex justify-between'>
        <h3 className='font-primary text-lg font-extrabold'>Project Employement</h3>
        <p className='flex items-center gap-1 text-sm font-semibold text-[#b3b9c0]'>
          <span>Last week</span>
          <span>
            <ChevronDown className='' size={18} />
          </span>
        </p>
      </div>
      <Chart />
    </div>
  )
}
