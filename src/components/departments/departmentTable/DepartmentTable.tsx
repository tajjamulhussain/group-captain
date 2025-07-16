import { useDepartments } from '@src/hooks/useDepartments'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const DepartmentTable = () => {
  const { departments } = useDepartments()

  const tableHeadData: any = {
    // id: 0,
    Name: 0,
    Description: '',
    'No Of Users': '',
  }

  const departmentData = departments?.map(({ id, name: mame, description, employees }) => {
    return {
      id,
      mame,
      description,
      employeescount: employees.filter((emp) => emp?.employee_status === 'Probation' || emp?.employee_status === 'Permanent')
        .length,
    }
  })
  return (
    <div className='space-y-5 px-2 md:px-0'>
      <div className='text-center font-primary font-bold'>Departments</div>
      <Table>
        <TableHead data={tableHeadData} />
        <TableRow data={departmentData} searchQuery={''} idColumn={false}></TableRow>
      </Table>
    </div>
  )
}
