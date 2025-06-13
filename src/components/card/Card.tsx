interface cardPropsType {
  heading: string
  No: string | number | null | any
  active?: boolean
  activeEmployees?: number
  InActiveEmployees?: number
  header1?: string
  header2?: string
}
export const Card = ({ heading, No, active, header1, header2, activeEmployees, InActiveEmployees }: cardPropsType) => {
  return (
    <div className='rounded-xl border shadow-md'>
      <div className='flex h-full w-full items-center px-5 py-3'>
        <div className='w-full space-y-3'>
          <div className=''>
            <h3 className='text-md font-primary font-bold'> {heading} </h3>
          </div>
          <div className='flex items-center justify-between'>
            <h2 className='font-primary text-3xl font-extrabold'>{No}</h2>

            {active && (
              <div>
                <h6 className='flex w-full items-center justify-between space-x-1'>
                  <span className='font-primary text-xs font-semibold lg:text-sm'>{header1} </span>
                  <span className='font-mono text-xs font-bold lg:text-sm'>{activeEmployees}</span>
                </h6>
                <h6 className='flex w-full items-center justify-between space-x-1'>
                  <span className='font-primary text-xs font-semibold lg:text-sm'>{header2} </span>
                  <span className='font-mono text-xs font-bold lg:text-sm'>{InActiveEmployees}</span>
                </h6>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
