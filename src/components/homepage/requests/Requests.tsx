import { BriefcaseMedical, Clock, UserCheck, UserPen } from 'lucide-react'
import { useCheckin } from '@src/hooks/useCheckin'
import { RequestComponent } from '@src/components/homepage/requests/requestComponent/RequestComponent'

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

  const probationCount = allUsers.filter((u) => u.employee_status?.toLowerCase() === 'probation').length
  const permanentCount = allUsers.filter((u) => u.employee_status?.toLowerCase() === 'permanent').length

  return (
    <div className='col-span-12 flex flex-col justify-between rounded-lg border p-5 shadow-lg lg:col-span-3'>
      <h3 className='font-primary text-lg font-bold'>Requests</h3>
      <RequestComponent RequestName='Profile update' count={usersUpdatedToday.length} icon={<UserPen size={18} />} />
      <RequestComponent
        RequestName='Probation'
        count={probationCount}
        icon={<Clock size={18} />}
        path='/users/status/probation'
      />
      <RequestComponent
        RequestName='Permanent'
        count={permanentCount}
        icon={<UserCheck size={18} />}
        path='/users/status/permanent'
      />
      <RequestComponent RequestName='Sick leave' count='5' icon={<BriefcaseMedical size={18} />} />
    </div>
  )
}
