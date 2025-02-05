import { useDepartments } from '@src/hooks/useDepartments'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const DepartmentTable = () => {
  const { departments } = useDepartments()
  console.log('department', departments)
  const tableHeadData: any = {
    // userid: 0,
    id: 0,
    Name: 0,
    Description: '',
  }
  const departmentData = departments?.map(({ id, name, description }) => {
    return {
      id,
      name,
      description,
    }
  })
  return (
    <div className='space-y-5'>
      <div className='text-center font-primary font-bold'>Departments</div>
      <Table>
        <TableHead data={tableHeadData} />
        <TableRow data={departmentData} searchQuery={''} idColumn={true}></TableRow>
      </Table>
    </div>
  )
}
