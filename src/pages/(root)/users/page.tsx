import { useEffect, useState } from 'react'
import { ArrowDown01, ArrowDown10, Plus, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { searchData, tableHeadData } from '@src/pages/(root)/users/data'
import { Button } from '@src/components/ui/button/Button'
import { Input } from '@src/components/ui/input/Input'
import { Select } from '@src/components/ui/select/Select'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export default function UsersPage() {
  const [sortOrder, setSortOrder] = useState<'asc' | 'dsc'>('asc')
  const [isChecked, setIsChecked] = useState(false)
  const [categorySearch, setcategorySearch] = useState('')
  const [searchText, setSearchText] = useState('')

  const { fetchAllRecord, allUsers, handleUpdateRecord } = useCheckin()
  const { authenticatedUser } = useAuth()

  const navigate = useNavigate()
  console.log('search text', searchText, categorySearch)
  const handleClick = () => {
    console.log('object')
    fetchAllRecord(`/users/search?${categorySearch}=${searchText}`)
  }
  console.log('all users>>>', allUsers)
  useEffect(() => {
    fetchAllRecord(`/users/search?${categorySearch}=${searchText}`)
  }, [isChecked])
  //  fetchAllRecord('/users/search?email=arsal@gmail.com')

  const handleCheckboxChange = (userId: any, value: any) => {
    setIsChecked(value)
    handleUpdateRecord(`/users/${userId}`, { isCheckInEnabled: value })
  }

  const employeesUser = allUsers?.filter((user) => user.role !== 'admin')
  const employeeUserFilteredData = employeesUser.map(
    ({
      id,
      employeeId,
      firstName,
      lastName,
      email,
      designation,
      department,
      isCheckInEnabled,
      cnicNumber,
      phone,
      joiningDate,
      lastDate,
      employeeStatus,
    }) => {
      const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        const day = date.getDate()
        const month = date.toLocaleString('default', { month: 'long' })
        const year = date.getFullYear()
        return `${day} ${month} ${year}`
      }

      return {
        id,
        employeeId,
        firstName,
        lastName,
        phone,
        email,
        designation,
        departmentName: department?.name,
        cnicNumber,
        joiningDate: joiningDate ? formatDate(joiningDate) : null,
        lastDate: lastDate ? formatDate(lastDate) : null,
        employeeStatus,
        isCheckInEnabled,
      }
    },
  )

  const sortedEmployees = [...employeeUserFilteredData].sort((a, b) => {
    const employeeIdA = a.employeeId ?? 0
    const employeeIdB = b.employeeId ?? 0

    if (sortOrder === 'asc') {
      return employeeIdA - employeeIdB
    }
    return employeeIdB - employeeIdA
  })

  const toggleSortOrder = () => {
    setSortOrder((prev) => (prev === 'asc' ? 'dsc' : 'asc'))
  }

  return (
    <div>
      {authenticatedUser.role === 'admin' && (
        <div className='space-y-3'>
          <div className='flex flex-row justify-between'>
            <Button className='text-sm' shadow='sm' size='xs' onClick={toggleSortOrder}>
              {sortOrder === 'asc' ?
                <ArrowDown10 size={18} />
              : <ArrowDown01 size={18} />}
              Sorting
            </Button>

            <div className='flex w-full max-w-[50%] items-center justify-center gap-2 px-2 py-1'>
              <Input id='' value={searchText} type='text' name='searchText' onChange={(e) => setSearchText(e.target.value)} />
              <Select
                handleChange={(e) => setcategorySearch(e.target.value)}
                options={searchData}
                value={categorySearch}
                name='categorySearch'
              />
              <Button size='sm' className='mt-1.5' onClick={handleClick}>
                <Search size={18} /> Search
              </Button>
            </div>

            <Button className='text-sm' shadow='sm' size='xs' onClick={() => navigate('create-user')}>
              <Plus size={18} /> Create User
            </Button>
          </div>
          <Table>
            <TableHead data={tableHeadData} />
            <TableRow data={sortedEmployees} searchQuery={''} handleCheckboxChange={handleCheckboxChange}></TableRow>
          </Table>
        </div>
      )}
    </div>
  )
}
