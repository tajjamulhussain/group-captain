import { useEffect, useState } from 'react'
import { ArrowDown01, ArrowDown10, Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useCheckin } from '@src/hooks/useCheckin'
import { tableHeadData } from '@src/pages/(root)/users/data'
import { Button } from '@src/components/ui/button/Button'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export default function UsersPage() {
  const [sortOrder, setSortOrder] = useState<'asc' | 'dsc'>('asc')
  const [isChecked, setIsChecked] = useState(false)

  const { fetchAllRecord, allUsers, handleUpdateRecord } = useCheckin()

  const navigate = useNavigate()

  useEffect(() => {
    fetchAllRecord('/users')
  }, [isChecked])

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
    <div className='space-y-3'>
      <div className='flex flex-row justify-between'>
        <Button className='text-sm' shadow='sm' size='xs' onClick={toggleSortOrder}>
          {sortOrder === 'asc' ?
            <ArrowDown10 size={18} />
          : <ArrowDown01 size={18} />}
          Sorting
        </Button>

        <Button className='text-sm' shadow='sm' size='xs' onClick={() => navigate('create-user')}>
          <Plus size={18} /> Create User
        </Button>
      </div>
      <Table>
        <TableHead data={tableHeadData} />
        <TableRow data={sortedEmployees} searchQuery={''} handleCheckboxChange={handleCheckboxChange}></TableRow>
      </Table>
    </div>
  )
}
