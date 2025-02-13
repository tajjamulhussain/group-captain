import { useEffect, useState } from 'react'
import { ArrowDown01, ArrowDown10, Plus, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { departmentIdData } from '@src/constants/data'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { useDepartments } from '@src/hooks/useDepartments'
import { searchData, tableHeadData } from '@src/pages/(root)/users/data'
import { employeeDataType, managerDataType } from '@src/pages/(root)/users/types'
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

  const departmentSearch = departmentIdData.find((dept) => dept.name.toLowerCase() === searchText.toLowerCase())?.id || searchText
  const search = categorySearch === 'departmentId' ? departmentSearch : searchText
  const url = categorySearch && searchText ? `/search?${categorySearch}=${search}` : ''

  const viewUserAccess = hasPermission(permissions, 'view:user')
  //
  const viewDepartmentAccess = hasPermission(permissions, 'view:department')
  const createUserAcess = hasPermission(permissions, 'create:user')

  // useEffect(() => {
  //   if (searchText === '') {
  //     fetchAllRecord('/users')
  //   }
  // }, [searchText])
  useEffect(() => {
    if (searchText === '' && (user?.roles[0].name === 'admin' || user?.roles[0].name === 'hr')) {
      fetchAllRecord('/users')
    } else if (searchText === '' && user?.roles[0].name === 'manager') {
      fetchAllDepartments('/departments')
    }
  }, [searchText])
  //

  const handleClick = () => {
    if (user?.roles[0].name === 'admin' || user?.roles[0].name === 'hr') {
      fetchAllRecord(`/users${url}`)
    } else if (user?.roles[0].name === 'manager') {
      fetchAllDepartments(`/users${url}`)
    }
  }

  // useEffect(() => {
  //   fetchAllRecord(`/users`)
  // }, [isChecked])
  useEffect(() => {
    if (searchText === '' && (user?.roles[0].name === 'admin' || user?.roles[0].name === 'hr')) {
      fetchAllRecord(`/users`)
    } else if (searchText === '' && (user?.roles[0].name === 'admin' || user?.roles[0].name === 'hr')) {
      fetchAllDepartments('/departments')
    }
  }, [isChecked])
  //

  const handleCheckboxChange = async (userId: any, value: any) => {
    if (user?.roles[0].name === 'admin' || user?.roles[0].name === 'hr') {
      await setIsChecked(value)
      await handleUpdateRecord(`/users/${userId}`, { isCheckInEnabled: value })
      await fetchAllRecord(`/users${url}`)
      await handleAuthentication()
    }
  }

  const employeesUser = allUsers?.filter((user) => Array.isArray(user.roles) && !user.roles.some((role) => role.name == 'admin'))
  const rolee = url ? allUsers : employeesUser

  const departmentUsers: managerDataType[] = departments.flatMap((dept: any) =>
    dept.employees.map(
      ({
        id,
        employee_id,
        first_name,
        last_name,
        email,
        designation,
        department,
        is_check_in_enabled,
        cnic_number,
        phone,
        joining_date,
        last_date,
        employee_status,
      }: any) => ({
        id,
        employee_id,
        first_name,
        last_name,
        email,
        designation,
        department,
        is_check_in_enabled,
        cnic_number,
        phone,
        joining_date,
        last_date,
        employee_status,
      }),
    ),
  )

  const manager =
    user?.roles[0].name === 'manager' ? departmentUsers
    : user?.roles[0].name === 'admin' || user?.roles[0].name === 'hr' ? rolee
    : []
  const employeeUserFilteredData: employeeDataType[] = manager.map(
    ({
      id,
      employee_id,
      first_name,
      last_name,
      email,
      designation,
      department,
      is_check_in_enabled,
      cnic_number,
      phone,
      joining_date,
      last_date,
      employee_status,
    }): any => {
      const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        const day = date.getDate()
        const month = date.toLocaleString('default', { month: 'long' })
        const year = date.getFullYear()
        return `${day} ${month} ${year}`
      }

      return {
        id,
        employeeId: employee_id,
        firstName: first_name,
        lastName: last_name,
        phone,
        email,
        designation,
        department: department?.name || department?.[0]?.name || user?.department?.name,
        cnicNumber: cnic_number,
        joiningDate: joining_date ? formatDate(joining_date) : null,
        lastDate:
          last_date ? formatDate(last_date)
          : last_date ? formatDate(last_date)
          : null,
        employeeStatus: employee_status,
        isCheckInEnabled: is_check_in_enabled,
      }
    },
  )

  console.log('departments>>>>', departments)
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
                <Button size='sm' className='mt-1.5' onClick={handleClick}>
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
