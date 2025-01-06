import { useEffect, useState } from 'react'
import { user } from '@src/contexts/checkinContext/CheckinContextType'
import { useCheckin } from '@src/hooks/useCheckin'
import { Table, TableHead, TableRow } from '@src/components/ui/table'
import { Button } from '../ui/button'

export const Admin = () => {
  const { fetchAllRecord, allUsers, handleUpdateRecord } = useCheckin()

  const [isChecked, setIsChecked] = useState(false)
  const [search, setSearch] = useState('')
  useEffect(() => {
    fetchAllRecord('/users')
  }, [isChecked])

  // useEffect(() => {
  //   fetchSingleRecord('/users/history')
  // }, [])

  const handleCheckboxChange = (userId: any, e: any) => {
    setIsChecked(e)
    handleUpdateRecord(`/users/${userId}`, { isCheckInEnabled: e })
  }

  const employeesUser = allUsers?.filter((user) => user.role !== 'admin')

  const tableHeadData: user = {
    id: undefined,
    email: '',
    firstName: '',
    lastName: '',
    isCheckInEnabled: false,
  }

  const employeeUserFilteredData = employeesUser.map(({ id, firstName, lastName, email, isCheckInEnabled }) => ({
    id,
    email,
    firstName,
    lastName,
    isCheckInEnabled,
  }))

  console.log(employeeUserFilteredData, 'employee user filtered data')
  return (
    <div className=''>
      <Table>
        <TableHead data={tableHeadData} />
        <TableRow data={employeeUserFilteredData} searchQuery={search} handleCheckboxChange={handleCheckboxChange}></TableRow>
      </Table>
    </div>
  )
}
{
  /* <form className='mx-auto max-w-md'>
  <label htmlFor='default-search' className='sr-only mb-2 text-sm font-medium'>
    Search
  </label>
  <div className='relative'>
    <div className='pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3'>
      <svg className='h-4 w-4' aria-hidden='true' xmlns='' fill='none' viewBox='0 0 20 20'>
        <path
          stroke='currentColor'
          stroke-linecap='round'
          stroke-linejoin='round'
          stroke-width='2'
          d='m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z'
        />
      </svg>
    </div>
    <input
      type='search'
      onChange={(e) => setSearch(e.target.value)}
      id='default-search'
      className='block w-full rounded-lg border-0 p-4 ps-10 text-sm'
      placeholder='Search Mockups, Logos...'
      required
    />

    <Button type='submit' className='absolute bottom-2.5 end-2.5 top-2'>
      Search
    </Button>
  </div>
</form> */
}
