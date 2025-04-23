import { useEffect, useState } from 'react'
import { useCheckin } from '@src/hooks/useCheckin'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'
import { Select } from '@src/components/ui/select/Select'
import { hasPermission } from '@src/utils/validations/hasPermission'

export const meta = {
  roles: ['admin'],
}
const options = [
  { name: 'Select status' },
  { name: 'Checked In', value: 'checked-in' },
  { name: 'Checked Out', value: 'checked-out' },
  { name: 'Checked Missing', value: 'checked-out-missing' },
]

const AttendanceUpdatePage = ({ permissions }: PageProps) => {
  const { fetchHistory, handleUpdateRecord, history } = useCheckin()
  const [formData, setFormData] = useState({
    checkInTime: '',
    checkOutTime: '',
    breakInTime: '',
    breakOutTime: '',
    status: '',
  })

  const updateAttendance = hasPermission(permissions, 'update:user')
  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')

  useEffect(() => {
    if (id) {
      fetchHistory(`attendence/${id}`)
    }
  }, [id])

  const getStatusNameFromValue = (value: string) => {
    const match = options.find((opt) => opt.value === value)
    return match?.name || ''
  }

  const getStatusValueFromName = (name: string) => {
    const match = options.find((opt) => opt.name === name)
    return match?.value || ''
  }

  useEffect(() => {
    if (history?.attendanceHistory && id) {
      const record = history.attendanceHistory.find((entry) => entry.id === Number(id))
      if (record) {
        const getTime = (datetime: string | null) => (datetime ? datetime.slice(11, 19) : '')
        setFormData({
          checkInTime: getTime(record.check_in_time),
          checkOutTime: getTime(record.check_out_time),
          breakInTime: getTime(record.break_in_time),
          breakOutTime: getTime(record.break_out_time),
          status: getStatusNameFromValue(record.status || ''),
        })
      }
    }
  }, [history, id])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!id) return
    const payload: Record<string, any> = {}

    if (formData.checkInTime.trim()) payload.newCheckInTime = formData.checkInTime
    if (formData.checkOutTime.trim()) payload.newCheckOutTime = formData.checkOutTime
    if (formData.breakInTime.trim()) payload.newBreakInTime = formData.breakInTime
    if (formData.breakOutTime.trim()) payload.newBreakOutTime = formData.breakOutTime
    if (formData.status) payload.status = getStatusValueFromName(formData.status)

    await handleUpdateRecord(`attendence/update/${id}`, payload)
    await fetchHistory(`attendence/${id}`)
  }

  return (
    <div className='mx-auto w-[-webkit-fill-available] px-5'>
      {updateAttendance && (
        <div className='space-y-7'>
          <div className='flex items-center justify-center gap-2'>
            <h3 className='text-center font-primary text-xl font-bold'>Update Attendance</h3>
          </div>
          <form onSubmit={handleSubmit} className='grid grid-cols-12 gap-x-1 gap-y-5'>
            <div className='col-span-12 sm:col-span-6'>
              <Input
                id='checkin'
                label='Check In Time'
                placeholder='Enter Check In Time'
                value={formData.checkInTime}
                name='checkInTime'
                onChange={handleChange}
              />
            </div>
            <div className='col-span-12 sm:col-span-6'>
              <Input
                id='checkout'
                label='Check Out Time'
                placeholder='Enter Check Out Time'
                value={formData.checkOutTime}
                name='checkOutTime'
                onChange={handleChange}
              />
            </div>
            <div className='col-span-12 sm:col-span-6'>
              <Input
                id='breakin'
                label='Break In Time'
                placeholder='Enter Break In Time'
                value={formData.breakInTime}
                name='breakInTime'
                onChange={handleChange}
              />
            </div>
            <div className='col-span-12 sm:col-span-6'>
              <Input
                id='breakout'
                label='Break Out Time'
                placeholder='Enter Break Out Time'
                value={formData.breakOutTime}
                name='breakOutTime'
                onChange={handleChange}
              />
            </div>
            <div className='col-span-12 sm:col-span-6'>
              <Select label='Status' name='status' value={formData.status} handleChange={handleChange} options={options} />
            </div>
            <Button className='col-span-12 text-sm' fullWidth shadow='sm' type='submit' size='xs'>
              Update Attendance
            </Button>
          </form>
        </div>
      )}
    </div>
  )
}

export default AttendanceUpdatePage
