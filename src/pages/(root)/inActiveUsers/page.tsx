import ActiveInActiveUsers from '@src/components/activeInActiveUsers/ActiveInActiveUsers'

const page = () => {
  const employeeStatuses = ['Resigned', 'Terminated'] // Example array of statuses
  return <ActiveInActiveUsers employeeStatuses={employeeStatuses} />
}

export default page
