import { useEffect, useState } from 'react'
import { useWorkFromHome } from '@src/hooks/useWorkFromHome'
import { Button } from '@src/components/ui/button'
import { DatePick } from '@src/components/ui/datePick/DatePick'
import { Input } from '@src/components/ui/input/Input'
import { formatDate, wfhInitialData } from '@src/components/workFromHome/workFromHomeForm/data'

export const WorkFromHomeForm = () => {
  const [wfhForm, setWfhForm] = useState(wfhInitialData)
  const [daysCount, setDaysCount] = useState(0)

  const { handleAddRecord, fetchSingleRecord } = useWorkFromHome()

  useEffect(() => {
    if (wfhForm.startDate && wfhForm.endDate) {
      const startDate = new Date(wfhForm.startDate)
      const endDate = new Date(wfhForm.endDate)

      if (!isNaN(startDate.getTime()) && !isNaN(endDate.getTime())) {
        if (endDate.getTime() >= startDate.getTime()) {
          const differenceInTime = endDate.getTime() - startDate.getTime()
          const differenceInDays = differenceInTime / (1000 * 60 * 60 * 24) + 1
          setDaysCount(differenceInDays)
        } else {
          setDaysCount(0)
        }
      } else {
        setDaysCount(0)
      }
    } else {
      setDaysCount(0)
    }
  }, [wfhForm.startDate, wfhForm.endDate])

  const handleChange = (e: any) => {
    if (e?.target) {
      const { name, value, type, checked } = e.target
      setWfhForm({
        ...wfhForm,
        [name]: type === 'checkbox' ? checked : value,
      })
    }
  }

  const handleJoinDate = (e: any) => {
    setWfhForm({ ...wfhForm, startDate: formatDate(e) })
  }

  const handleLastDate = (e: any) => {
    setWfhForm({ ...wfhForm, endDate: formatDate(e) })
  }

  const handleSubmit = async () => {
    await handleAddRecord('work-from-home/apply', wfhForm)
    await fetchSingleRecord(`work-from-home/my-work-from-home`)
  }

  return (
    <div className='px-2 md:px-0'>
      <div className='grid grid-cols-12 gap-4'>
        <div className='col-span-12 sm:col-span-6'>
          <DatePick
            handleChange={handleJoinDate}
            label='Start Date *'
            placeholder='Start Date'
            selectedDate={wfhForm?.startDate}
            name='startDate'
          />
        </div>

        <div className='col-span-12 sm:col-span-6'>
          <DatePick
            handleChange={handleLastDate}
            label='End Date *'
            placeholder='End Date'
            selectedDate={wfhForm?.endDate}
            name='endDate'
          />
        </div>
        <div className='col-span-12 sm:col-span-6'>
          <Input
            id='reason'
            name='reason'
            label='Reason'
            value={wfhForm.reason}
            required={true}
            placeholder='Select Reason'
            onChange={handleChange}
            maxLength={256}
          />
          <p className='mt-1 text-right font-sans text-sm italic text-gray-500'>max {wfhForm?.reason?.length}/256 characters</p>
        </div>

        <div className='col-span-12 space-y-1.5 sm:col-span-6'>
          <h5 className='ml-1 flex items-center justify-between text-nowrap font-sans text-sm tracking-wide text-foreground'>
            Days Count
          </h5>
          <p className='text-foreground-varient block w-full rounded-md border border-divider bg-content1 px-2 py-1.5 pl-4 capitalize text-foreground outline-none sm:text-sm sm:leading-6'>
            No of Days for work from home: <span className='font-bold'> {daysCount} </span>
          </p>
        </div>
        <div className='col-span-12 mt-2 sm:col-span-6'>
          <label className='flex items-center space-x-3'>
            <span className=''>Equipment Required</span>
            <input
              type='checkbox'
              name='equipment'
              checked={wfhForm.equipment}
              onChange={handleChange}
              className='h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary'
            />
          </label>
        </div>
        <div className='col-span-12 mx-auto'>
          <Button shadow='sm' className='px-5' onClick={handleSubmit} size='xs'>
            Apply Work From Home
          </Button>
        </div>
      </div>
    </div>
  )
}
