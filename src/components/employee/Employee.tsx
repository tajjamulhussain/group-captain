import 'react-toastify/dist/ReactToastify.css'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { LeaveCards } from '@src/components/employee/leave/leaveCards/LeaveCards'
import { Table, TableHead, TableRow } from '@src/components/ui/table'
import { CheckInCheckOut } from './checkInCheckOut/CheckInCheckOut'

export const Employee = () => {
  const {} = useAuth()
  const { allUsers } = useCheckin()

  // const queryParams = new URLSearchParams(window.location.search)
  // const id = queryParams.get('id')

  // useEffect(() => {

  //   fetchAllRecord(`users/history/${id}`)
  //   console.log('object')
  // }, [])
  console.log('all users', allUsers)
  const tableHeadData: any = {
    // id: 0,
    // 'user-Id': 0,
    Date: '',
    Day: '',
    'Check In': '',
    'Check Out': '',
    'Break Out': '',
    'Break In': 0,
    'Total Break Time': '',
    'Worked Hrs': '',
    'Office Hrs': '',
    Reason: '',
    Remarks: '',
  }
  // no check-in check-out detail data thats why taking all users data for some time
  const employeeUserFilteredData = allUsers?.map(({}) => {
    return {}
  })
  return (
    <div className='space-y-16'>
      <LeaveCards />
      <CheckInCheckOut />
      <div>
        <Table>
          <TableHead data={tableHeadData} />
          <TableRow data={employeeUserFilteredData} searchQuery={''}></TableRow>
        </Table>
      </div>
    </div>
  )
}
