import { useEmpFeature } from '@src/hooks/useEmpFeature'
import { dateFormat } from '@src/components/functions/functions'

export const EmpFeature = () => {
  const { singlEmpFeature } = useEmpFeature()
  return (
    <>
      {singlEmpFeature?.map((itemlist, index) => (
        <div className='col-span-12'>
          <div
            className={`col-span-12 grid grid-cols-12 gap-4 py-2 ${singlEmpFeature.length > 0 && index === 0 ? 'border-t' : 'border-t-0'} ${singlEmpFeature.length > 1 && index - 1 ? 'border-b' : ''}`}
            key={index}
          >
            <div className='col-span-12 grid grid-cols-12 gap-3'>
              <div className='col-span-6'>
                <strong className='text-lg'>Designation</strong>
                <p>{itemlist?.designation || '-'}</p>
              </div>
              <div className='col-span-6'>
                <strong className='text-lg'>Employment Type</strong>
                <p>{itemlist?.employment_type || '-'}</p>
              </div>
              <div className='col-span-6'>
                <strong className='text-lg'>Start Date</strong>
                <p>{dateFormat(itemlist?.start_date) || '-'}</p>
              </div>
              <div className='col-span-6'>
                <strong className='text-lg'>End Date</strong>
                <p>{dateFormat(itemlist?.end_date) || '-'}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  )
}
