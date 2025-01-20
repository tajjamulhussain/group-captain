import { useState } from 'react'
import { useCheckin } from '@src/hooks/useCheckin'
import { formatDate, leaveInitialData } from '@src/pages/(root)/leaves/data'
import { Button } from '@src/components/ui/button'
import { DatePick } from '@src/components/ui/datePick/DatePick'
import { Input } from '@src/components/ui/input/Input'

interface leaveFormPropsType {
  handleLeavesData?: () => void
}
export const LeaveForm = ({ handleLeavesData }: leaveFormPropsType) => {
  const [leaveForm, setLeaveForm] = useState(leaveInitialData)
  const { createUser } = useCheckin()
  const handleChange = (e: any) => {
    if (e?.target) {
      const { name, value } = e.target
      setLeaveForm({ ...leaveForm, [name]: value })
    }
  }

  const handleJoinDate = (e: any) => {
    setLeaveForm({ ...leaveForm, startDate: formatDate(e) })
  }

  const handleLastDate = (e: any) => {
    setLeaveForm({ ...leaveForm, endDate: formatDate(e) })
  }

  const handleSubmit = async () => {
    await createUser('leaves/apply', leaveForm)
    handleLeavesData?.()
    setLeaveForm(leaveInitialData)
  }
  console.log(leaveForm, 'leave form>>>')
  return (
    <div>
      <div className='grid grid-cols-12 gap-4'>
        <div className='col-span-12 sm:col-span-6'>
          <Input
            id='leaveType'
            name='leaveType'
            type='text'
            label='Leave Type : '
            value={leaveForm.leaveType}
            placeholder='Leave Type'
            onChange={handleChange}
          />
        </div>

        <div className='col-span-12 sm:col-span-6'>
          <Input
            id='reason'
            name='reason'
            type='text'
            label='Reason  : '
            value={leaveForm.reason}
            placeholder='Reason'
            onChange={handleChange}
          />
        </div>

        <div className='col-span-12 sm:col-span-6'>
          <DatePick
            handleChange={handleJoinDate}
            label='Start Date :'
            placeholder='Start Date'
            selectedDate={leaveForm?.startDate}
            name='startDate'
          />
        </div>

        <div className='col-span-12 sm:col-span-6'>
          <DatePick
            handleChange={handleLastDate}
            label='End Date :'
            placeholder='End Date'
            selectedDate={leaveForm?.endDate}
            name='endDate'
          />
        </div>

        <Button shadow='sm' className='col-span-12' fullWidth onClick={handleSubmit} size='xs'>
          Apply Leave
        </Button>
      </div>
    </div>
  )
}
