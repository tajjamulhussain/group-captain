import { useEffect, useState } from 'react'
import { ArrowDown01, ArrowDown10 } from 'lucide-react'
import { useCheckin } from '@src/hooks/useCheckin'
import { useMsi } from '@src/hooks/useMsi'
import { allUsersHeadData } from '@src/components/msi/msiTable/data'
import { Search } from '@src/components/search/Search'
import { Button } from '@src/components/ui/button'
import { Sorting } from '@src/components/ui/sorting/Sorting'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const MsiTable = () => {
  const { fetchAllMsiRecord } = useMsi()
  const { fetchAllRecord, allUsers } = useCheckin()

  const [sortOrder, setSortOrder] = useState<'asc' | 'dsc'>('asc')

  const [searchParams, setSearchParams] = useState({
    text: '',
  })

  useEffect(() => {
    fetchAllMsiRecord('/equipments')
    fetchAllRecord(`/users`)
  }, [])

  useEffect(() => {
    if (searchParams.text === '') {
      fetchAllRecord(`/users`)
    }
  }, [searchParams.text])

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (searchParams.text.trim()) {
      fetchAllRecord(`/users/search?query=${encodeURIComponent(searchParams.text.trim())}`)
    } else {
      fetchAllRecord(`/users`)
    }
  }

  const employeeUserFilteredData = allUsers?.map((employee: any) => ({
    idd: employee?.id,
    employeeId: employee.employee_id,
    firstName: employee.first_name,
    lastName: employee.last_name,
    phone: employee.phone,
    email: employee.email,
    designation: employee.designation,
    department: employee.department?.name || employee.department?.[0]?.name,
    cnicNumber: employee.cnic_number,
    employeeStatus: employee.employee_status,
  }))

  const sortedEmployees = Sorting({ sortOrder, data: employeeUserFilteredData })

  const toggleSortOrder = () => {
    setSortOrder((prev) => (prev === 'asc' ? 'dsc' : 'asc'))
  }

  return (
    <>
      <div className='flex flex-col justify-between gap-3 sm:flex-row sm:gap-0'>
        <Button className='text-sm' shadow='sm' size='xs' onClick={toggleSortOrder}>
          {sortOrder === 'asc' ?
            <ArrowDown10 size={15} />
          : <ArrowDown01 size={15} />}
          Sorting
        </Button>
        <Search searchParams={searchParams} setSearchParams={setSearchParams} handleSearch={handleSearch} />
      </div>
      <div className='px-2 md:px-0'>
        <Table>
          <TableHead data={allUsersHeadData} />
          <TableRow data={sortedEmployees} searchQuery={''} idColumn={false}></TableRow>
        </Table>
      </div>
    </>
  )
}
