import { FormEvent, useEffect, useState } from 'react'
import { X } from 'lucide-react'
import DatePicker from 'react-datepicker'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { useTickets } from '@src/hooks/useTickets'
import { departments } from '@src/pages/(root)/tickets/data'
import { dateFormat, formatTimeFromTimestamp } from '@src/components/functions/functions'
import { formatDate } from '@src/components/leaves/leaveForm/data'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'

interface FormData {
  [key: string]: string | undefined
}

const Page = () => {
  const [selectedDepartment, setSelectedDepartment] = useState<string>('')
  const [selectedField, setSelectedField] = useState<string>('')
  const [time, setTime] = useState<string>('')
  const [formData, setFormData] = useState<FormData>({})
  const [dates, setDates] = useState<Date[]>([])
  console.log('dates', dates)
  const { handleAddTicketRecord, fetchSingleTicketRecord, userTicketsHistory, setuserTicketsHistory } = useTickets()
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const date =
      selectedField === 'checkInTime' ? formData?.checkInTime
      : selectedField === 'checkOutTime' ? formData.checkOutTime
      : selectedField === 'breakInTime' ? formData?.breakInTime
      : selectedField === 'breakOutTime' ? formData?.breakOutTime
      : selectedField === 'extraWorkDay' ? formData?.extraWorkDay
      : null

    const type =
      selectedField === 'checkInTime' ? 'checkin'
      : selectedField === 'checkOutTime' ? 'checkout'
      : selectedField === 'breakInTime' ? 'breakin'
      : selectedField === 'breakOutTime' ? 'breakout'
      : null
    console.log('date', date, 'type', type)
    if (type && date) fetchSingleTicketRecord(`/tickets/getHistoryByDate/${type}/${date}`)
  }, [formData.checkInTime, formData.checkOutTime, formData.breakOutTime, formData.breakInTime, formData.extraWorkDay])
  console.log('formData', formData)
  const handleChange = (selectedDates: Date | Date[] | null) => {
    // Always convert to array
    const datesArray =
      Array.isArray(selectedDates) ? selectedDates
      : selectedDates ? [selectedDates]
      : []

    // Filter out dates that are already in the state
    const newDates = datesArray.filter((newDate) => !dates.some((existingDate) => existingDate.getTime() === newDate.getTime()))

    if (newDates.length > 0) {
      setDates((prev) => [...prev, ...newDates])
      console.log('Selected dates:', newDates)
    } else if (datesArray.length > 0) {
      console.log('Some dates were already selected')
    }
  }

  const handleInputChange = (e: any, name?: string) => {
    const updatedValue = e.target ? e.target.value : formatDate(e)
    console.log('formatDate', formatDate(e))
    setFormData((prev) => {
      return {
        ...prev,
        [name || e.target.name]: updatedValue,
      }
    })

    if (name === 'time') {
      setTime(updatedValue)
    }
  }

  const toISODateTimeWithoutMs = (date: string, time: string): string => {
    return `${date}T${time}`
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const formattedCheckinDateTime = formData.checkInTime && time ? toISODateTimeWithoutMs(formData.checkInTime, time) : undefined
    const formattedCheckoutDateTime =
      formData.checkOutTime && time ? toISODateTimeWithoutMs(formData.checkOutTime, time) : undefined
    const formattedBreakinDateTime = formData.breakInTime && time ? toISODateTimeWithoutMs(formData.breakInTime, time) : undefined
    const formattedBreakOutDateTime =
      formData.breakOutTime && time ? toISODateTimeWithoutMs(formData.breakOutTime, time) : undefined
    const formattedExtraWorkDay = formData.extraWorkDay ? formData.extraWorkDay : undefined

    const a = departments[selectedDepartment]?.find((f) => f.value === selectedField)
    const dateField =
      formData.checkInTime ||
      formData.checkOutTime ||
      formData.breakInTime ||
      formData.breakOutTime ||
      formData.extraWorkDay ||
      ''
    console.log('dateField', dateField)
    const payload = {
      title:
        formData.title ||
        (formData.checkInTime ? 'Request for Checkin Time'
        : formData.checkOutTime ? 'Request Checkout Time'
        : formData.extraWorkDay ? 'Request for Extra Work Day'
        : a?.label),
      description: formData.description,
      department: selectedDepartment,
      user_id: user?.id,
      date: dateField,
      checkinTime: formattedCheckinDateTime,
      checkoutTime: formattedCheckoutDateTime,
      breakInTime: formattedBreakinDateTime,
      breakOutTime: formattedBreakOutDateTime,
      extraWorkDay: formattedExtraWorkDay,
      dates: dates,
    }

    handleAddTicketRecord('/tickets', payload, navigate)
  }

  const renderField = () => {
    const field = departments[selectedDepartment]?.find((f) => f.value === selectedField)
    if (!field) return null
    console.log('field', field)
    if (field.component) {
      const Component = field.component
      return (
        <div className='grid grid-cols-12 gap-4'>
          <div className='col-span-12 sm:col-span-6'>
            {field.label !== 'Request for Extra Work Day' ?
              <Component
                handleChange={(e: any) => handleInputChange(e, field.name!)}
                label={field.label1}
                placeholder={field.label1}
                selectedDate={formData[field.name || ''] || ''}
                name={field.name || ''}
                required
              />
            : <div className='space-y-1.5'>
                <DatePicker
                  filterDate={(date) => {
                    if (selectedField === 'extraWorkDay') {
                      const now = new Date()
                      const currentMonth = now.getMonth()
                      const currentYear = now.getFullYear()

                      // Allow dates only from the current month
                      return date.getMonth() === currentMonth && date.getFullYear() === currentYear
                    }

                    return true
                  }}
                  dayClassName={(date) => {
                    if (selectedField === 'extraWorkDay') {
                      const today = new Date()
                      today.setHours(0, 0, 0, 0) // remove time for accurate comparison
                      const target = new Date(date)
                      target.setHours(0, 0, 0, 0)

                      if (target < new Date(today.getFullYear(), today.getMonth(), 1)) {
                        // Only disable dates before this month
                        return 'disabled-day'
                      }
                    }

                    return ''
                  }}
                  selected={null}
                  selectsMultiple
                  inline
                  className='placeholder:text-foreground-varient block w-full rounded-md border bg-content1 px-2 py-1.5 pl-4 text-foreground outline-none sm:text-sm sm:leading-6'
                  onChange={handleChange}
                />
                <div>
                  <h3 className='mb-2 mt-3 text-lg font-medium'>Selected Dates:</h3>
                  <p className='space-y-2'>
                    {dates.length > 0 ?
                      dates.map((date, index) => (
                        <div
                          key={index}
                          className='flex items-center justify-between rounded bg-gray-100 px-3 py-1 text-sm text-black'
                        >
                          <span>{dateFormat(date)}</span>
                          <button
                            type='button'
                            className=''
                            onClick={() => {
                              setDates((prev) => prev.filter((d) => d.getTime() !== date.getTime()))
                            }}
                          >
                            <X className='h-4 w-4 !text-black' />
                          </button>
                        </div>
                      ))
                    : <span>No dates selected.</span>}
                  </p>
                </div>
              </div>
            }
          </div>
          {field.name !== 'extraWorkDay' && (
            <>
              <div className='col-span-12 sm:col-span-6'>
                <Input
                  label={
                    field.name === 'checkInTime' ? 'Check-in Time'
                    : field.name === 'checkOutTime' ?
                      'Check-out Time'
                    : field.name === 'breakOutTime' ?
                      'Break-out Time'
                    : field.name === 'breakInTime' ?
                      'Break-in Time'
                    : ''
                  }
                  name={
                    field.name === 'checkInTime' ? 'checkInTime'
                    : field.name === 'checkOutTime' ?
                      'CheckOutTime'
                    : field.name === 'breakOutTime' ?
                      'BreakOutTime'
                    : field.name === 'breakInTime' ?
                      'BreakInTime'
                    : ''
                  }
                  value={formatTimeFromTimestamp(userTicketsHistory.time) || ''}
                  id=''
                  readonly
                />
              </div>
              <div className='col-span-6 space-y-2 sm:col-span-2'>
                <label className='ml-1 flex items-center justify-between text-nowrap font-sans text-sm tracking-wide text-foreground'>
                  {field.name === 'checkInTime' ? 'Correct Check-in Time' : ''}
                  {field.name === 'checkOutTime' ? 'Correct Check-out Time' : ''}
                  {field.name === 'breakInTime' ? 'Correct Break-in Time' : ''}
                  {field.name === 'breakOutTime' ? 'Correct Break-out Time' : ''}
                </label>
                <input
                  type='time'
                  value={time || ''}
                  onChange={(e) => handleInputChange(e, 'time')}
                  step='60'
                  required
                  className='placeholder:text-foreground-varient block w-full rounded-md border bg-content1 px-2 py-1.5 pl-4 text-foreground outline-none sm:text-sm sm:leading-6'
                />
              </div>
            </>
          )}
        </div>
      )
    } else {
      return (
        <div className='space-y-3'>
          <Input
            id='title'
            type='text'
            name='title'
            value={formData.title || field.label}
            label='Title'
            onChange={(e) => handleInputChange(e, 'title')}
          />
          <Input
            id='description'
            type='text'
            name='description'
            value={formData.description || ''}
            label='Description'
            onChange={(e) => handleInputChange(e, 'description')}
          />
        </div>
      )
    }
  }

  return (
    <div className='space-y-7 p-6'>
      <div>
        <h1 className='mb-4 text-center text-xl font-bold'>Ticket System</h1>

        {/* Department Selection - Always Visible */}
        <div className='mb-4'>
          <label className='mb-2 block text-lg font-medium'>
            {selectedDepartment ? 'Selected Department:' : 'Select Department:'}
          </label>

          {!selectedDepartment ?
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className='w-full rounded border px-3 py-2 text-black'
            >
              <option value=''>Select Department</option>
              {Object.keys(departments).map((dept) => (
                <option key={dept} value={dept} className='text-black'>
                  {dept}
                </option>
              ))}
            </select>
          : <div className='flex items-center justify-between rounded border bg-gray-100 px-3 py-2'>
              <span className='font-medium text-black'>{selectedDepartment}</span>
              <button
                type='button'
                onClick={() => {
                  setSelectedDepartment('')
                  setSelectedField('')
                  setFormData({})
                  setTime('')
                  setuserTicketsHistory({ time: '' })
                }}
                className='text-blue-600 hover:text-blue-800 hover:underline'
              >
                Change Department
              </button>
            </div>
          }
        </div>

        {/* Request Form - Only shown when department is selected */}
        {selectedDepartment && (
          <form onSubmit={handleSubmit} className='space-y-4'>
            <div className='mb-4'>
              <label className='mb-2 block text-lg font-medium'>Request Type:</label>
              <select
                value={selectedField}
                onChange={(e) => {
                  setSelectedField(e.target.value)
                  setFormData({})
                  setTime('')
                  setuserTicketsHistory({ time: '' })
                }}
                className='w-full rounded border px-3 py-2 text-black'
                required
              >
                <option value=''>Select Request Type</option>
                {departments[selectedDepartment].map((field) => (
                  <option key={field.value} value={field.value}>
                    {field.label}
                  </option>
                ))}
              </select>
            </div>

            {selectedField && renderField()}

            <div className='flex justify-end'>
              <Button type='submit' disabled={!selectedField} className='mt-4'>
                Submit Request
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

export default Page
