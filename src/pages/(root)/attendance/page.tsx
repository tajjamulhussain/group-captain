import { useEffect, useState } from 'react'
import { useCheckin } from '@src/hooks/useCheckin'
import { Button } from '@src/components/ui/button'
import { DatePick } from '@src/components/ui/datePick/DatePick'
import { Select } from '@src/components/ui/select/Select'
import { hasPermission } from '@src/utils/validations/hasPermission'

export const meta = {
  roles: ['admin'],
}
const options = [
  { name: 'Select status' },
  { name: 'Checked In', value: 'checked-in' },
  { name: 'Checked Out', value: 'checked-out' },
  { name: 'Checked Out Missing', value: 'checked-out-missing' },
  { name: 'Checked In Missing', value: 'check-in-missing' },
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
  const [originalData, setOriginalData] = useState({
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
  const formatForDisplay = (datetime: string | null) => (datetime ? datetime.replace('T', ' ').slice(0, 19) : '')

  useEffect(() => {
    if (history?.attendanceHistory && id) {
      const record = history.attendanceHistory.find((entry) => entry.id === Number(id))
      if (record) {
        const newData = {
          checkInTime: formatForDisplay(record.check_in_time),
          checkOutTime: formatForDisplay(record.check_out_time),
          breakInTime: formatForDisplay(record.break_in_time),
          breakOutTime: formatForDisplay(record.break_out_time),
          status: getStatusNameFromValue(record.status || ''),
        }
        setFormData(newData)
        setOriginalData(newData)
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

    const formatForSubmit = (value: string) => {
      if (!value.trim()) return null
      const offset = -new Date().getTimezoneOffset()
      const hours = Math.floor(offset / 60)
      const minutes = offset % 60
      const formattedOffset = `${hours >= 0 ? '+' : '-'}${Math.abs(hours)
        .toString()
        .padStart(2, '0')}:${Math.abs(minutes).toString().padStart(2, '0')}`
      return value.trim().replace(' ', 'T') + formattedOffset
    }

    // Only add fields that have changed
    if (formData.checkInTime !== originalData.checkInTime) {
      payload.newCheckInTime = formatForSubmit(formData.checkInTime)
    }

    if (formData.checkOutTime !== originalData.checkOutTime) {
      payload.newCheckOutTime = formatForSubmit(formData.checkOutTime)
    }

    if (formData.breakInTime !== originalData.breakInTime) {
      payload.newBreakInTime = formatForSubmit(formData.breakInTime)
    }

    if (formData.breakOutTime !== originalData.breakOutTime) {
      payload.newBreakOutTime = formatForSubmit(formData.breakOutTime)
    }

    if (formData.status !== originalData.status) {
      payload.status = getStatusValueFromName(formData.status)
    }

    if (Object.keys(payload).length > 0) {
      await handleUpdateRecord(`attendence/update/${id}`, payload)
      await fetchHistory(`attendence/${id}`)
    }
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
              <DatePick
                label='Check In Time'
                placeholder='Enter Check In Time'
                name='checkInTime'
                handleChange={(date: any) => {
                  if (!date) {
                    setFormData((prev) => ({ ...prev, checkInTime: '' }))
                    return
                  }

                  const year = date.getFullYear()
                  const month = String(date.getMonth() + 1).padStart(2, '0')
                  const day = String(date.getDate()).padStart(2, '0')
                  const hours = String(date.getHours()).padStart(2, '0')
                  const minutes = String(date.getMinutes()).padStart(2, '0')

                  const localDateTime = `${year}-${month}-${day} ${hours}:${minutes}`
                  setFormData((prev) => ({ ...prev, checkInTime: localDateTime }))
                }}
                selectedDate={formData.checkInTime}
                showTime={true}
              />
            </div>
            <div className='col-span-12 sm:col-span-6'>
              <DatePick
                label='Check Out Time'
                placeholder='Enter Check Out Time'
                name='checkOutTime'
                handleChange={(date: any) => {
                  if (!date) {
                    setFormData((prev) => ({ ...prev, checkOutTime: '' }))
                    return
                  }

                  const year = date.getFullYear()
                  const month = String(date.getMonth() + 1).padStart(2, '0')
                  const day = String(date.getDate()).padStart(2, '0')
                  const hours = String(date.getHours()).padStart(2, '0')
                  const minutes = String(date.getMinutes()).padStart(2, '0')

                  const localDateTime = `${year}-${month}-${day} ${hours}:${minutes}`
                  setFormData((prev) => ({ ...prev, checkOutTime: localDateTime }))
                }}
                selectedDate={formData.checkOutTime}
                showTime={true}
              />
            </div>
            <div className='col-span-12 sm:col-span-6'>
              <DatePick
                label='Break In Time'
                placeholder='Enter Break In Time'
                name='breakInTime'
                handleChange={(date: any) => {
                  if (!date) {
                    setFormData((prev) => ({ ...prev, breakInTime: '' }))
                    return
                  }

                  const year = date.getFullYear()
                  const month = String(date.getMonth() + 1).padStart(2, '0')
                  const day = String(date.getDate()).padStart(2, '0')
                  const hours = String(date.getHours()).padStart(2, '0')
                  const minutes = String(date.getMinutes()).padStart(2, '0')

                  const localDateTime = `${year}-${month}-${day} ${hours}:${minutes}`
                  setFormData((prev) => ({ ...prev, breakInTime: localDateTime }))
                }}
                selectedDate={formData.breakInTime}
                showTime={true}
              />
            </div>
            <div className='col-span-12 sm:col-span-6'>
              <DatePick
                label='Break Out Time'
                placeholder='Enter Break Out Time'
                name='breakOutTime'
                handleChange={(date: any) => {
                  if (!date) {
                    setFormData((prev) => ({ ...prev, breakOutTime: '' }))
                    return
                  }

                  const year = date.getFullYear()
                  const month = String(date.getMonth() + 1).padStart(2, '0')
                  const day = String(date.getDate()).padStart(2, '0')
                  const hours = String(date.getHours()).padStart(2, '0')
                  const minutes = String(date.getMinutes()).padStart(2, '0')

                  const localDateTime = `${year}-${month}-${day} ${hours}:${minutes}`
                  setFormData((prev) => ({ ...prev, breakOutTime: localDateTime }))
                }}
                selectedDate={formData.breakOutTime}
                showTime={true}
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
