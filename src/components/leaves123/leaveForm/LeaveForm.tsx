import { useEffect, useState } from 'react'
import { useLeave } from '@src/hooks/useLeave'
import { formatDate, leaveDurationData, leaveInitialData } from '@src/components/leaves123/leaveForm/data'
import { LeaveTypeData, ReasonTypeData } from '@src/components/leaves123/leaveForm/data'
import { Button } from '@src/components/ui/button'
import { DatePick } from '@src/components/ui/datePick/DatePick'
import { Select } from '@src/components/ui/select/Select'

interface leaveFormPropsType {
  handleLeavesData?: () => void
}

interface leaveDataType {
  leaveType: string
  leaveDuration?: number
  reason: string
  startDate: string
  endDate: string
}
export const LeaveForm = ({ handleLeavesData }: leaveFormPropsType) => {
  const [leaveForm, setLeaveForm] = useState<leaveDataType>(leaveInitialData)
  const [daysCount, setDaysCount] = useState(0)

  const { handleAddRecord } = useLeave()

  useEffect(() => {
    if (leaveForm.startDate && leaveForm.endDate) {
      const startDate = new Date(leaveForm.startDate)
      const endDate = new Date(leaveForm.endDate)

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
  }, [leaveForm.startDate, leaveForm.endDate])

  const handleChange = (e: any) => {
    if (e?.target) {
      const { name, value } = e.target
      if (name === 'leaveDuration') {
        setLeaveForm({ ...leaveForm, [name]: Number(value) })
      } else {
        setLeaveForm({ ...leaveForm, [name]: value })
      }
    }
  }
  console.log(leaveForm)
  const handleJoinDate = (e: any) => {
    setLeaveForm({ ...leaveForm, startDate: formatDate(e) })
  }

  const handleLastDate = (e: any) => {
    setLeaveForm({ ...leaveForm, endDate: formatDate(e) })
  }

  const handleSubmit = async () => {
    if (leaveForm.leaveDuration === 0.5) {
      const { endDate, ...updatedLeaveForm } = leaveForm // Omit endDate
      await handleAddRecord('leaves/apply', updatedLeaveForm)
    } else {
      await handleAddRecord('leaves/apply', leaveForm)
    }
    // await handleAddRecord('leaves/apply', leaveForm)
    handleLeavesData?.()
    setLeaveForm(leaveInitialData)
  }
  console.log('leaveForm', leaveForm)
  return (
    <div className='px-2 md:px-0'>
      <div className='grid grid-cols-12 gap-4'>
        <div className='col-span-12 sm:col-span-3'>
          <Select
            label='Leave Type'
            name='leaveType'
            value={leaveForm.leaveType}
            options={LeaveTypeData}
            handleChange={handleChange}
            required={true}
            selectText='Select leave type'
          />
        </div>
        <div className='col-span-12 sm:col-span-3'>
          <Select
            label='Leave Duration'
            name='leaveDuration'
            value={leaveForm.leaveDuration || ''}
            options={leaveDurationData}
            handleChange={handleChange}
            required={true}
            selectText='Select leave duration'
            leaveduration
          />
        </div>
        <div className='col-span-12 sm:col-span-6'>
          <Select
            label='Reason'
            name='reason'
            value={leaveForm.reason}
            options={ReasonTypeData}
            handleChange={handleChange}
            required={true}
            selectText='Select Reason'
          />
        </div>
        <div className='col-span-12 sm:col-span-6'>
          <DatePick
            handleChange={handleJoinDate}
            label={`${leaveForm.leaveDuration !== 0.5 ? 'Start Date *' : 'Date'}`}
            placeholder='Start Date'
            selectedDate={leaveForm?.startDate}
            name='startDate'
          />
        </div>

        {leaveForm.leaveDuration !== 0.5 && (
          <div className='col-span-12 sm:col-span-6'>
            <DatePick
              handleChange={handleLastDate}
              label='End Date *'
              placeholder='End Date'
              selectedDate={leaveForm?.endDate}
              name='endDate'
            />
          </div>
        )}

        <div className='col-span-12 space-y-1.5 sm:col-span-6'>
          <h5 className='ml-1 flex items-center justify-between text-nowrap font-sans text-sm tracking-wide text-foreground'>
            Days Count
          </h5>
          <p className='text-foreground-varient block w-full rounded-md border border-divider bg-content1 px-2 py-1.5 pl-4 capitalize text-foreground outline-none sm:text-sm sm:leading-6'>
            No of Days for leave <span className='font-bold'> {daysCount} </span>
          </p>
        </div>
        <div className='col-span-12 mx-auto'>
          <Button shadow='sm' className='px-5' onClick={handleSubmit} size='xs'>
            Apply Leave
          </Button>
        </div>
      </div>
    </div>
  )
}
