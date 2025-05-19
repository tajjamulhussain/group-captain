import ActiveInActiveUsers from '@src/components/activeInActiveUsers/ActiveInActiveUsers'

const page = () => {
  const employeeStatus = ['Resigned', 'Terminated'] // Example array of statuses
  return <ActiveInActiveUsers employeeStatus={employeeStatus} />
}

export default page
