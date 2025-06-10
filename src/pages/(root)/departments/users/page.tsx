import ActiveInActiveUsers from '@src/components/activeInActiveUsers/ActiveInActiveUsers'

const page = () => {
  const employeeStatus = ['Probation', 'Permanent']
  return <ActiveInActiveUsers employeeStatus={employeeStatus} />
}

export default page
