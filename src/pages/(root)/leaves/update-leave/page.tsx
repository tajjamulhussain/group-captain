import { useEffect, useState } from 'react'
import { useLeave } from '@src/hooks/useLeave'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'
import { Select } from '@src/components/ui/select/Select'
import { hasPermission } from '@src/utils/validations/hasPermission'

export const meta = {
  roles: ['admin'],
}
const options = [
  { name: 'Select status', value: '' },
  { name: 'pending', value: 'pending' },
  { name: 'approved', value: 'approved' },
  { name: 'rejected', value: 'rejected' },
]

interface leaveStateType {
  leaveType: string
  startDate: string
  endDate: string
  reason: string
  status: string
  leaveDuration?: number
}

const LeaveUpdate = ({ permissions }: PageProps) => {
  const { fetchSingleRecord, handleUpdateRecord, singleLeave } = useLeave()
  const [formData, setFormData] = useState<leaveStateType>({
    leaveType: '',
    startDate: '',
    endDate: '',
    reason: '',
    status: '',
  })

  const updateAttendance = hasPermission(permissions, 'update:user')
  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')

  useEffect(() => {
    if (id) {
      fetchSingleRecord(`leaves/${id}`)
    }
  }, [id])

  useEffect(() => {
    if (singleLeave) {
      setFormData({
        leaveType: singleLeave.leave_type ?? '',
        startDate: singleLeave.start_date ?? '',
        endDate: singleLeave.end_date ?? '',
        reason: singleLeave.reason ?? '',
        status: singleLeave.status ?? '',
        leaveDuration: singleLeave.leave_duration,
      })
    }
  }, [singleLeave])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!id) return

    const payload = {
      leave_type: formData.leaveType,
      start_date: formData.startDate,
      end_date: formData.endDate,
      reason: formData.reason,
      status: formData.status,
      leave_duration: formData.leaveDuration,
    }

    if (Object.keys(payload).length > 0) {
      await handleUpdateRecord(`leaves/update/${id}`, payload)
      await fetchSingleRecord(`leaves/${id}`)
    }
  }

  return (
    <div className='mx-auto w-[-webkit-fill-available] px-5'>
      {updateAttendance && (
        <div className='space-y-7'>
          <div className='flex items-center justify-center gap-2'>
            <h3 className='text-center font-primary text-xl font-bold'>Update Leave</h3>
          </div>
          <form onSubmit={handleSubmit} className='grid grid-cols-12 gap-x-1 gap-y-5'>
            <div className='col-span-12 sm:col-span-6'>
              <Input
                id={'leavetype'}
                label='Leave Type'
                placeholder='Leave Type'
                name='leaveType'
                value={formData.leaveType || ''}
                onChange={handleChange}
                disable={true}
              />
            </div>
            <div className='col-span-12 sm:col-span-6'>
              <Input
                id={'leaveDuration'}
                label='Leave Duration'
                placeholder='Leave Duration'
                name='startDate'
                value={formData.leaveDuration || ''}
                onChange={handleChange}
                disable={true}
              />
            </div>
            <div className='col-span-12 sm:col-span-6'>
              <Input
                id={'startdate'}
                label='Start Date'
                placeholder='Start Date'
                name='startDate'
                value={formData.startDate || ''}
                onChange={handleChange}
                disable={true}
              />
            </div>
            <div className='col-span-12 sm:col-span-6'>
              <Input
                id={'enddate'}
                label='End Date'
                placeholder='End Date'
                name='endDate'
                value={formData.endDate || ''}
                onChange={handleChange}
                disable={true}
              />
            </div>
            <div className='col-span-12 sm:col-span-6'>
              <Input
                id={'reason'}
                label='Reason'
                placeholder='Reason'
                name='reason'
                value={formData.reason || ''}
                onChange={handleChange}
                disable={true}
              />
            </div>
            <div className='col-span-12 sm:col-span-6'>
              <Select label='Status' name='status' value={formData.status} handleChange={handleChange} options={options} />
            </div>
            <Button className='col-span-12 text-sm' fullWidth shadow='sm' type='submit' size='xs'>
              Update Leave
            </Button>
          </form>
        </div>
      )}
    </div>
  )
}

export default LeaveUpdate
