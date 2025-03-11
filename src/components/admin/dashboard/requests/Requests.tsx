import { BriefcaseBusiness, BriefcaseMedical, Luggage, UserPen } from 'lucide-react'
import { useCheckin } from '@src/hooks/useCheckin'
import { RequestComponent } from '@src/components/admin/dashboard/requests/requestComponent/RequestComponent'

export const Requests = () => {
  const { allUsers } = useCheckin()

  const today = new Date().toISOString().split('T')[0]

  const usersUpdatedToday = allUsers.filter((user) => {
    if (typeof user.updated_at === 'string') {
      const updatedAtDate = new Date(user.updated_at).toISOString().split('T')[0]
      return updatedAtDate === today
    }
    return false
  })

  console.log(usersUpdatedToday.length)
  return (
    <div className='col-span-12 flex flex-col justify-between rounded-lg border p-5 shadow-lg lg:col-span-3'>
      <h3 className='font-primary text-lg font-bold'>Requests</h3>
      <RequestComponent RequestName='Profile update' count={usersUpdatedToday.length} icon={<UserPen size={18} />} />
      <RequestComponent RequestName='Bussiness trip' count='2' icon={<BriefcaseBusiness size={18} />} />
      <RequestComponent RequestName='Vocation' count='16' icon={<Luggage size={18} />} />
      <RequestComponent RequestName='Sick leave' count='5' icon={<BriefcaseMedical size={18} />} />
    </div>
  )
}
