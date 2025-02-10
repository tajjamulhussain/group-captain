import 'react-toastify/dist/ReactToastify.css'
// import { useCheckin } from '@src/hooks/useCheckin'
import { CheckInCheckOut } from '@src/components/employee/checkInCheckOut/CheckInCheckOut'
import { LeaveCards } from '@src/components/employee/leave/leaveCards/LeaveCards'
import { UserTable } from '../userData/userTable/UserTable'

export const Employee = () => {
  // const { allUsers } = useCheckin()

  // const tableHeadData: any = {
  //   Date: '',
  //   Day: '',
  //   'Check In': '',
  //   'Check Out': '',
  //   'Break Out': '',
  //   'Break In': 0,
  //   'Total Break Time': '',
  //   'Worked Hrs': '',
  //   'Office Hrs': '',
  //   Reason: '',
  //   Remarks: '',
  // }
  // no check-in check-out detail data thats why taking all users data for some time
  // const employeeUserFilteredData = allUsers?.map(({}) => {
  //   return {}
  // })
  return (
    <div className='space-y-16'>
      <LeaveCards />
      <CheckInCheckOut />
      <div>
        {/* <Table>
          <TableHead data={tableHeadData} />
          <TableRow data={employeeUserFilteredData} searchQuery={''}></TableRow>
        </Table> */}
        <UserTable />
      </div>
    </div>
  )
}

// const queryParams = new URLSearchParams(window.location.search)
// const id = queryParams.get('id')

// useEffect(() => {

//   fetchAllRecord(`users/history/${id}`)
//   console.log('object')
// }, [])
