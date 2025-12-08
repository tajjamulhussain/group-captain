import DepartmentUsers from '@src/components/departmentUsers/DepartmentUsers'

const page = () => {
  const employeeStatus = ['Probation', 'Permanent']
  return <DepartmentUsers employeeStatus={employeeStatus} />
}

export default page
