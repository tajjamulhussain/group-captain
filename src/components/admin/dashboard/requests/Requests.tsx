import { BriefcaseBusiness, BriefcaseMedical, Luggage, UserPen } from 'lucide-react'
import { RequestComponent } from '@src/components/admin/dashboard/requests/requestComponent/RequestComponent'

export const Requests = () => {
  // // Sample array of date strings
  // const userss = [
  //   { id: 1, name: 'Alice', joiningDate: '2023-03-15 11:35:21' },
  //   { id: 2, name: 'Bob', joiningDate: '2023-03-01 09:12:45' },
  //   { id: 3, name: 'Charlie', joiningDate: '2023-02-10 14:22:33' },
  //   { id: 4, name: 'David', joiningDate: '2023-03-25 18:05:10' },
  //   { id: 5, name: 'Eve', joiningDate: '2023-04-05 07:55:00' },
  // ]

  // // Get the current month and year
  // const currentDate = new Date()
  // const currentMonth = currentDate.getMonth() // 0-based month (0 = January)
  // const currentYear = currentDate.getFullYear()

  // // Filter users who joined in the current month
  // const usersJoinedThisMonth = userss.filter((user) => {
  //   // Parse the joiningDate string into a Date object
  //   const joiningDate = new Date(user.joiningDate)
  //   // Check if the joining date matches the current month and year
  //   return joiningDate.getMonth() === currentMonth && joiningDate.getFullYear() === currentYear
  // })

  // // Get the length of the filtered array
  // const numberOfUsersJoinedThisMonth = usersJoinedThisMonth.length

  // console.log(`Number of users joined this month: ${numberOfUsersJoinedThisMonth}`)
  return (
    <div className='col-span-12 flex flex-col justify-between rounded-lg border p-5 shadow-lg lg:col-span-3'>
      <h3 className='font-primary text-lg font-bold'>Requests</h3>
      <RequestComponent RequestName='Profile update' count='9' icon={<UserPen size={18} />} />
      <RequestComponent RequestName='Bussiness trip' count='2' icon={<BriefcaseBusiness size={18} />} />
      <RequestComponent RequestName='Vocation' count='16' icon={<Luggage size={18} />} />
      <RequestComponent RequestName='Sick leave' count='5' icon={<BriefcaseMedical size={18} />} />
    </div>
  )
}
