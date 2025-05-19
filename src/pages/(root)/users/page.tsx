import ActiveInActiveUsers from '@src/components/activeInActiveUsers/ActiveInActiveUsers'

const page = () => {
  const employeeStatuses = ['Probation', 'Permanent'] // Example array of statuses
  return <ActiveInActiveUsers employeeStatuses={employeeStatuses} />
}

export default page
