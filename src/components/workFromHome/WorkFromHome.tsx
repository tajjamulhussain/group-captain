import { WorkFromHomeForm } from './workFromHomeForm/WorkFromHomeForm'
import { WorkFromHomeStatus } from './workFromHomeStatus/WorkFromHomeStatus'

export const WorkFromHome = () => {
  return (
    <div className='mt-5 space-y-5'>
      <div className='space-y-4'>
        <h1 className='text-center font-primary text-lg font-bold'> Apply Wrok From Home </h1>
        <WorkFromHomeForm />
      </div>
      <div className='space-y-3'>
        <WorkFromHomeStatus />
      </div>
    </div>
  )
}
