import { useEffect, useState } from 'react'
import { ArrowDown01, ArrowDown10, Plus, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { useDepartments } from '@src/hooks/useDepartments'
import { searchData, tableHeadData } from '@src/pages/(root)/users/data'
import { formatDate, formatTimeFromTimestamp } from '@src/components/functions/functions'
import { Button } from '@src/components/ui/button/Button'
import { Input } from '@src/components/ui/input/Input'
import { Select } from '@src/components/ui/select/Select'
import { Table, TableHead, TableRow } from '@src/components/ui/table'
import { hasPermission } from '@src/utils/validations/hasPermission'

export const meta = {
  roles: ['admin', 'hr', 'manager'],
}

export default function UsersPage({ permissions }: PageProps) {
  const [sortOrder, setSortOrder] = useState<'asc' | 'dsc'>('asc')
  const [isChecked, setIsChecked] = useState(false)
  const [categorySearch, setcategorySearch] = useState<number | string>('searchTerm')
  const [searchText, setSearchText] = useState<string>('')

  const { fetchAllRecord, allUsers, handleUpdateRecord } = useCheckin()

  const { fetchAllDepartments, departments } = useDepartments()
  const { handleAuthentication, user } = useAuth()
  const navigate = useNavigate()

  const departmentSearch = departments.find((dept) => dept.name.toLowerCase() === searchText.toLowerCase())?.id || searchText
  const search = categorySearch === 'departmentId' ? departmentSearch : searchText
  const url = categorySearch && searchText ? `/search?${categorySearch}=${search}` : ''

  const viewUserAccess = hasPermission(permissions, 'view:user')
  const viewDepartmentAccess = hasPermission(permissions, 'view:department')
  const createUserAcess = hasPermission(permissions, 'create:user')

  const adminHr = user?.roles[0].name === 'admin' || user?.roles[0].name === 'hr'

  useEffect(() => {
    if (searchText === '' && adminHr) {
      fetchAllRecord('/users')
    } else if (searchText === '' && user?.roles[0].name === 'manager') {
      fetchAllDepartments('/departments')
    }
  }, [searchText])

  const handleSearch = () => {
    if (adminHr) {
      fetchAllRecord(`/users${url}`)
    } else if (user?.roles[0].name === 'manager') {
      fetchAllDepartments(`/users${url}`)
    }
  }

  useEffect(() => {
    if (searchText === '' && adminHr) {
      fetchAllRecord(`/users`)
    } else if (searchText === '' && user?.roles[0].name === 'manager') {
      fetchAllDepartments('/departments')
    }
  }, [isChecked])

  const handleCheckboxChange = async (userId: any, value: any) => {
    if (adminHr) {
      await setIsChecked(value)
      await handleUpdateRecord(`/users/${userId}`, { isCheckInEnabled: value })
      await fetchAllRecord(`/users${url}`)
      await handleAuthentication()
    }
  }

  const employeesUser = allUsers?.filter((user) => Array.isArray(user.roles) && !user.roles.some((role) => role.name == 'admin'))
  const rolee = url ? allUsers : employeesUser

  const departmentUsers = departments?.flatMap((dept: any) => dept?.employees?.map((employee: any) => ({ ...employee })))

  const usersTableData = (() => {
    if (user?.roles[0]?.name === 'manager') return departmentUsers
    if (['admin', 'hr'].includes(user?.roles[0]?.name ?? '')) return rolee
    return []
  })()

  const employeeUserFilteredData = usersTableData?.map((employee: any) => ({
    id: employee?.id,
    employeeId: employee.employee_id,
    firstName: employee.first_name,
    lastName: employee.last_name,
    Checkin: formatTimeFromTimestamp(employee.check_in_time) || '-',
    Checkout: formatTimeFromTimestamp(employee.check_out_time) || '-',
    // phone: employee.phone,
    email: employee.email,
    designation: employee.designation,
    department: employee.department?.name || employee.department?.[0]?.name || user?.department?.name,
    // cnicNumber: employee.cnic_number,
    joiningDate: employee.joining_date ? formatDate(employee.joining_date) : null,
    lastDate: employee.last_date ? formatDate(employee.last_date) : null,
    employeeStatus: employee.employee_status,
    isCheckInEnabled: employee.is_check_in_enabled,
  }))

  const sortedEmployees = [...employeeUserFilteredData].sort((a, b) => {
    const idA = Number(a.employeeId)
    const idB = Number(b.employeeId)

    if (sortOrder === 'asc') {
      return idA - idB
    }
    return idB - idA
  })

  const toggleSortOrder = () => {
    setSortOrder((prev) => (prev === 'asc' ? 'dsc' : 'asc'))
  }

  return (
    <div>
      {(viewUserAccess || viewDepartmentAccess) && (
        <div className='space-y-3'>
          <div className='flex flex-row justify-between'>
            <Button className='text-sm' shadow='sm' size='xs' onClick={toggleSortOrder}>
              {sortOrder === 'asc' ?
                <ArrowDown10 size={18} />
              : <ArrowDown01 size={18} />}
              Sorting
            </Button>
            {user?.roles[0].name === 'admin' && (
              <div className='flex w-full max-w-[50%] items-center justify-center gap-2 px-2'>
                <div>
                  <Input id='' value={searchText} type='text' name='searchText' onChange={(e) => setSearchText(e.target.value)} />
                </div>
                <div>
                  <Select
                    handleChange={(e) => setcategorySearch(e.target.value)}
                    options={searchData}
                    value={categorySearch}
                    name='categorySearch'
                  />
                </div>
                <Button size='sm' className='mt-1.5' onClick={handleSearch}>
                  <Search size={18} /> Search
                </Button>
              </div>
            )}

            {createUserAcess && (
              <Button className='text-sm' shadow='sm' size='xs' onClick={() => navigate('create-user')}>
                <Plus size={18} /> Create User
              </Button>
            )}
          </div>
          <Table>
            <TableHead data={tableHeadData} />
            <TableRow
              data={sortedEmployees}
              searchQuery={''}
              handleCheckboxChange={handleCheckboxChange}
              idColumn={false}
            ></TableRow>
          </Table>
        </div>
      )}
    </div>
  )
}
