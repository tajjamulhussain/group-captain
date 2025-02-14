import { ChevronDown } from 'lucide-react'
import { StaffChart } from '@src/components/admin/dashboard/staffTurnover/staffChart/StaffChart'

export const StaffTurnover = () => {
  return (
    <div className='col-span-12 w-full rounded-lg border p-5 shadow-lg xl:col-span-6'>
      <div className='flex items-center justify-between'>
        <h3 className='text-center font-primary text-lg font-bold'>Staff Turnover</h3>
        <p className='flex items-center gap-1 text-sm font-semibold text-[#b3b9c0]'>
          <span>Mar-Nov,2025</span>
          <span>
            <ChevronDown size={15} />
          </span>
        </p>
      </div>
      <StaffChart />
    </div>
  )
}
