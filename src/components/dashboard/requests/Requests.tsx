import { BriefcaseBusiness, BriefcaseMedical, Luggage, UserPen } from 'lucide-react'
import { RequestComponent } from '@src/components/dashboard/requests/requestComponent/RequestComponent'

export const Requests = () => {
  return (
    <div className='col-span-12 flex flex-col justify-between rounded-lg border p-5 shadow-lg lg:col-span-3'>
      <h3 className='font-primary text-lg font-bold'>Requests</h3>
      {/* <div className='space-y-5'> */}
      <RequestComponent RequestName='Profile update' count='9' icon={<UserPen size={18} />} />
      <RequestComponent RequestName='Bussiness trip' count='2' icon={<BriefcaseBusiness size={18} />} />
      <RequestComponent RequestName='Vocation' count='16' icon={<Luggage size={18} />} />
      <RequestComponent RequestName='Sick leave' count='5' icon={<BriefcaseMedical size={18} />} />
      {/* </div> */}
    </div>
  )
}
