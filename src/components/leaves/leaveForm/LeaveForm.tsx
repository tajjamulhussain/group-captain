import { useEffect, useState } from 'react'
import { useLeave } from '@src/hooks/useLeave'
import { formatDate, leaveDurationData, leaveInitialData } from '@src/components/leaves/leaveForm/data'
import { LeaveTypeData, ReasonTypeData } from '@src/components/leaves/leaveForm/data'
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

  const handleJoinDate = (e: any) => {
    setLeaveForm({ ...leaveForm, startDate: formatDate(e) })
  }

  const handleLastDate = (e: any) => {
    setLeaveForm({ ...leaveForm, endDate: formatDate(e) })
  }

  const handleSubmit = async () => {
    // For half-day leaves (first half: 0.5 or second half: 0.25), omit endDate
    if (leaveForm.leaveDuration === 0.5 || leaveForm.leaveDuration === 0.25) {
      const { endDate, ...updatedLeaveForm } = leaveForm // Omit endDate
      await handleAddRecord('leaves/apply', updatedLeaveForm)
    } else {
      await handleAddRecord('leaves/apply', leaveForm)
    }
    handleLeavesData?.()
    setLeaveForm(leaveInitialData)
  }

  return (
    <div className='space-y-6'>
      <div className='grid grid-cols-12 gap-6'>
        <div className='col-span-12 sm:col-span-6 lg:col-span-4'>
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
        <div className='col-span-12 sm:col-span-6 lg:col-span-4'>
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
        <div className='col-span-12 lg:col-span-4'>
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
        <div className='col-span-12 sm:col-span-6 lg:col-span-4'>
          <DatePick
            handleChange={handleJoinDate}
            label={`${leaveForm.leaveDuration === 1.0 ? 'Start Date *' : 'Date'}`}
            placeholder='Start Date'
            selectedDate={leaveForm?.startDate}
            name='startDate'
          />
        </div>

        {leaveForm.leaveDuration === 1.0 && (
          <div className='col-span-12 sm:col-span-6 lg:col-span-4'>
            <DatePick
              handleChange={handleLastDate}
              label='End Date *'
              placeholder='End Date'
              selectedDate={leaveForm?.endDate}
              name='endDate'
            />
          </div>
        )}

        <div className='col-span-12 sm:col-span-6 lg:col-span-4'>
          <div className='space-y-2'>
            <label className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>Days Count</label>
            <div className='rounded-2xl border border-slate-200/70 bg-slate-50/80 px-4 py-3.5'>
              <p className='text-sm font-medium text-slate-600'>
                No of Days for leave{' '}
                <span className='ml-2 text-lg font-semibold text-slate-900'>{daysCount}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className='flex items-center justify-end border-t border-slate-200/70 pt-6'>
        <Button
          shadow='sm'
          className='rounded-full px-8 py-2.5 text-sm font-semibold shadow-md shadow-slate-900/10'
          onClick={handleSubmit}
          size='xs'
          icon='check'
          iconPlacement='start'
        >
          Apply Leave
        </Button>
      </div>
    </div>
  )
}
