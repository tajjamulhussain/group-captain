import { ChevronDown } from 'lucide-react'
import { EmployeeChart } from '@src/components/admin/dashboard/employement/employeeChart/EmployeeChart'

export const Employement = () => {
  return (
    <div className='col-span-12 w-full space-y-4 rounded-lg border p-4 shadow-lg sm:col-span-6'>
      <div className='flex justify-between'>
        <h3 className='text-center text-lg font-bold'>Project Employement</h3>
        <p className='flex items-center gap-1 text-sm font-semibold text-[#b3b9c0]'>
          <span>Last Week</span>
          <span>
            <ChevronDown className='' size={15} />
          </span>
        </p>
      </div>
      <EmployeeChart />
    </div>
  )
}
