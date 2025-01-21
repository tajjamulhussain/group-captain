import { useCheckin } from '@src/hooks/useCheckin'

interface cardPropsType {
  heading: string
  No: string | number | null
  icon: React.ReactNode
  percentage: string
  trendDown?: boolean
  active?: boolean
}
export const Card = ({ heading, No, icon, percentage, trendDown, active }: cardPropsType) => {
  const { allUsers } = useCheckin()
  const activeEmployees =
    Array.isArray(allUsers) ?
      allUsers.filter(
        (user) => user?.role === 'employee' && (user.employeeStatus === 'active' || user.employeeStatus === 'Active'),
      ).length
    : 0
  const InActiveEmployees =
    Array.isArray(allUsers) ?
      allUsers.filter((user) => user?.role === 'employee' && user.employeeStatus === 'Inactive').length
    : 0
  return (
    <div className='rounded-xl border shadow-md'>
      <div className='space-y-2 p-8'>
        <div className='flex items-center justify-between'>
          <h3 className='text-md font-primary font-bold'> {heading} </h3>
          {active === true && <h2 className='font-primary text-3xl font-extrabold'>{No}</h2>}
        </div>
        <div className='flex items-center justify-between'>
          {active !== true && <h2 className='font-primary text-3xl font-extrabold'>{No}</h2>}
          <div>
            <div>
              {active && (
                <div>
                  <h6 className='flex w-full items-center justify-between space-x-1'>
                    <span className='text-xs font-semibold'>Active </span>
                    <span className='font-sans text-xs font-bold'>{activeEmployees}</span>
                  </h6>
                  <h6 className='flex w-full items-center justify-between space-x-1'>
                    <span className='text-xs font-semibold'>Inactive </span>
                    <span className='font-sans text-xs font-bold'>{InActiveEmployees}</span>
                  </h6>
                </div>
              )}
            </div>
          </div>
          <div className={`flex gap-4 ${trendDown ? 'font-extrabold text-green-600' : 'text-green-400'}`}>
            {icon}
            <p> {percentage} </p>
          </div>
        </div>
      </div>
    </div>
  )
}
