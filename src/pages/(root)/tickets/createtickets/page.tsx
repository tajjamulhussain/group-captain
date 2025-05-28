import { FormEvent, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { useTickets } from '@src/hooks/useTickets'
import { departments } from '@src/pages/(root)/tickets/data'
import { formatTimeFromTimestamp } from '@src/components/functions/functions'
import { formatDate } from '@src/components/leaves /leaveForm/data'
// import TicketsTable from '@src/components/ticketsTable/TicketsTable'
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
  const { handleAddTicketRecord, fetchSingleTicketRecord, userTicketsHistory, setuserTicketsHistory } = useTickets()
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const date =
      selectedField === 'checkInTime' ? formData?.checkInTime
      : selectedField === 'checkOutTime' ? formData.checkOutTime
      : null
    const type =
      selectedField === 'checkInTime' ? 'checkin'
      : selectedField === 'checkOutTime' ? 'checkout'
      : null
    if (type && date) fetchSingleTicketRecord(`/tickets/getHistoryByDate/${type}/${date}`)
  }, [formData.checkInTime, formData.checkOutTime])

  const handleInputChange = (e: any, name?: string) => {
    const updatedValue = e.target ? e.target.value : formatDate(e)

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
    // Combine date and time to a single ISO string without ms or timezone
    return `${date}T${time}`
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const formattedCheckinDateTime = formData.checkInTime && time ? toISODateTimeWithoutMs(formData.checkInTime, time) : undefined
    const formattedCheckoutDateTime =
      formData.checkOutTime && time ? toISODateTimeWithoutMs(formData.checkOutTime, time) : undefined
    const a = departments[selectedDepartment]?.find((f) => f.value === selectedField)
    const payload = {
      title:
        formData.title ||
        (formData.checkInTime ? 'Request for Checkin Time'
        : formData.checkOutTime ? 'Request Checkout Time'
        : a?.label),
      description: formData.description,
      department: selectedDepartment,
      user_id: user?.id,
      date: formData.checkInTime || formData.checkOutTime || '',
      checkinTime: formattedCheckinDateTime,
      checkoutTime: formattedCheckoutDateTime,
    }

    handleAddTicketRecord('/tickets', payload, navigate)
  }

  const renderField = () => {
    const field = departments[selectedDepartment]?.find((f) => f.value === selectedField)
    if (!field) return null

    if (field.component) {
      const Component = field.component
      return (
        <div className='grid grid-cols-12 gap-4'>
          <div className='col-span-12 sm:col-span-6'>
            <Component
              handleChange={(e: any) => handleInputChange(e, field.name!)}
              label={field.label1}
              placeholder={field.label1}
              selectedDate={formData[field.name || ''] || ''}
              name={field.name || ''}
              required
            />
          </div>
          <div className='col-span-12 sm:col-span-6'>
            <Input
              label={field.name === 'checkInTime' ? 'Check-in Time' : 'Check-out Time'}
              name={field.name === 'checkInTime' ? 'checkInTime' : 'CheckOutTime'}
              value={formatTimeFromTimestamp(userTicketsHistory.time) || ''}
              id=''
              readonly
            />
          </div>
          <div className='col-span-6 space-y-2 sm:col-span-2'>
            <label className='ml-1 flex items-center justify-between text-nowrap font-sans text-sm tracking-wide text-foreground'>
              {/* Correct Checkout Time */}
              {field.name === 'checkInTime' ? 'Correct Checkin Time' : 'Correct Checkout Time'}
            </label>
            <input
              type='time'
              value={time || ''}
              onChange={(e) => handleInputChange(e, 'time')}
              // step='1'
              step='60'
              required
              className='placeholder:text-foreground-varient block w-full rounded-md border bg-content1 px-2 py-1.5 pl-4 text-foreground outline-none sm:text-sm sm:leading-6'
            />
          </div>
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

  console.log('formData', formData)

  return (
    // mx-auto w-full max-w-[80%]
    <div className='space-y-7 p-6'>
      <div>
        <h1 className='mb-4 text-center text-xl font-bold'>Ticket System</h1>
        {!selectedDepartment ?
          <div className='mb-4'>
            <label className='mb-2 block text-lg font-medium'>Select Department:</label>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className='w-full rounded border px-3 py-2'
            >
              <option value=''>Select Department</option>
              {Object.keys(departments).map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                  {/* Department */}
                </option>
              ))}
            </select>
          </div>
        : <form onSubmit={handleSubmit}>
            <div className='mb-4'>
              <label className='mb-2 block text-lg font-medium'> Request Name:</label>
              <select
                value={selectedField}
                onChange={(e) => {
                  setSelectedField(e.target.value)
                  setFormData({})
                  setTime('')
                  setuserTicketsHistory({ time: '' })
                }}
                className='w-full rounded border px-3 py-2'
              >
                <option value=''>Select Request</option>
                {departments[selectedDepartment].map((field) => (
                  <option key={field.value} value={field.value}>
                    {field.label}
                  </option>
                ))}
              </select>
            </div>

            {renderField()}

            <div className='flex justify-center'>
              <Button
                type='button'
                onClick={() => {
                  setSelectedDepartment('')
                  setFormData({})
                  setTime('')
                  setuserTicketsHistory({ time: '' })
                  setSelectedField('')
                }}
                className='mt-4'
              >
                Back
              </Button>
              <Button type='submit' className='ml-4 mt-4'>
                Submit
              </Button>
            </div>
          </form>
        }
      </div>
      {/* <div>
        <h3 className='mb-4 font-primary text-lg font-semibold'> Tickets History </h3>
        <TicketsTable />
      </div> */}
    </div>
  )
}

export default Page
