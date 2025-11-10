import { FormEvent, useEffect, useMemo, useState } from 'react'
import { CalendarDays, ClipboardList, Clock, X } from 'lucide-react'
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

const CreateTicketPage = () => {
  const [selectedDepartment, setSelectedDepartment] = useState<string>('')
  const [selectedField, setSelectedField] = useState<string>('')
  const [time, setTime] = useState<string>('')
  const [formData, setFormData] = useState<FormData>({})
  const [dates, setDates] = useState<string[]>([])
  const { handleAddTicketRecord, fetchSingleTicketRecord, userTicketsHistory, setuserTicketsHistory } = useTickets()
  const { user } = useAuth()
  const navigate = useNavigate()

  const departmentSummaries = useMemo(
    () =>
      Object.keys(departments).map((dept) => ({
        name: dept,
        requestCount: departments[dept]?.length ?? 0,
      })),
    [],
  )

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

    if (type && date) fetchSingleTicketRecord(`/tickets/getHistoryByDate/${type}/${date}`)
  }, [formData.breakInTime, formData.breakOutTime, formData.checkInTime, formData.checkOutTime, formData.extraWorkDay, fetchSingleTicketRecord, selectedField])

  const handleChange = (selectedDates: Date | Date[] | null) => {
    const datesArray =
      Array.isArray(selectedDates) ? selectedDates
      : selectedDates ? [selectedDates]
      : []

    const newDates = datesArray
      .map((d) => d.toString())
      .filter((newDate) => !dates.includes(newDate))

    if (newDates.length > 0) {
      setDates((prev) => [...prev, ...newDates])
    }
  }

  const handleInputChange = (e: any, name?: string) => {
    const updatedValue = e?.target ? e.target.value : formatDate(e)
    setFormData((prev) => ({
      ...prev,
      [name || e.target.name]: updatedValue,
    }))

    if (name === 'time') {
      setTime(updatedValue)
    }
  }

  const toISODateTimeWithoutMs = (date: string, inputTime: string): string => {
    return `${date}T${inputTime}`
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const formattedCheckinDateTime = formData.checkInTime && time ? toISODateTimeWithoutMs(formData.checkInTime, time) : undefined
    const formattedCheckoutDateTime = formData.checkOutTime && time ? toISODateTimeWithoutMs(formData.checkOutTime, time) : undefined
    const formattedBreakinDateTime = formData.breakInTime && time ? toISODateTimeWithoutMs(formData.breakInTime, time) : undefined
    const formattedBreakOutDateTime = formData.breakOutTime && time ? toISODateTimeWithoutMs(formData.breakOutTime, time) : undefined
    const formattedExtraWorkDay = formData.extraWorkDay ? formData.extraWorkDay : undefined

    const departmentField = departments[selectedDepartment]?.find((f) => f.value === selectedField)
    const dateField =
      formData.checkInTime ||
      formData.checkOutTime ||
      formData.breakInTime ||
      formData.breakOutTime ||
      formData.extraWorkDay ||
      ''

    const payload = {
      title:
        formData.title ||
        (formData.checkInTime ? 'Request for Checkin Time'
        : formData.checkOutTime ? 'Request Checkout Time'
        : formData.extraWorkDay ? 'Request for Extra Work Day'
        : departmentField?.label),
      description: formData.description,
      department: selectedDepartment,
      user_id: user?.id,
      date: dateField,
      checkinTime: formattedCheckinDateTime,
      checkoutTime: formattedCheckoutDateTime,
      breakInTime: formattedBreakinDateTime,
      breakOutTime: formattedBreakOutDateTime,
      extraWorkDay: formattedExtraWorkDay,
      dates,
    }

    handleAddTicketRecord('/tickets', payload, navigate)
  }

  const renderField = () => {
    const field = departments[selectedDepartment]?.find((f) => f.value === selectedField)
    if (!field) return null

    if (field.component) {
      const Component = field.component
      return (
        <div className='grid grid-cols-12 gap-5'>
          <div className='col-span-12 md:col-span-6'>
            {field.label !== 'Request for Extra Work Day' ? (
              <Component
                handleChange={(value: any) => handleInputChange(value, field.name!)}
                label={field.label1}
                placeholder={field.label1}
                selectedDate={formData[field.name || ''] || ''}
                name={field.name || ''}
                required
              />
            ) : (
              <div className='space-y-4'>
                <DatePicker
                  filterDate={(date) => {
                    if (selectedField === 'extraWorkDay') {
                      const now = new Date()
                      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
                    }
                    return true
                  }}
                  dayClassName={(date) => {
                    if (selectedField === 'extraWorkDay') {
                      const today = new Date()
                      today.setHours(0, 0, 0, 0)
                      const target = new Date(date)
                      target.setHours(0, 0, 0, 0)
                      if (target < new Date(today.getFullYear(), today.getMonth(), 1)) {
                        return 'disabled-day'
                      }
                    }
                    return ''
                  }}
                  selected={null}
                  selectsMultiple
                  inline
                  className='rounded-2xl border border-slate-200/70 bg-white p-3'
                  onChange={handleChange}
                />
                <div className='rounded-2xl border border-slate-200/70 bg-white px-4 py-3 shadow-inner'>
                  <h3 className='mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700'>
                    <CalendarDays className='h-4 w-4 text-slate-500' /> Selected dates
                  </h3>
                  <div className='flex flex-col gap-2'>
                    {dates.length > 0 ? (
                      dates.map((date, index) => (
                        <div
                          key={`${date}-${index}`}
                          className='flex items-center justify-between rounded-xl border border-slate-200/70 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700'
                        >
                          <span>{dateFormat(date)}</span>
                          <button
                            type='button'
                            className='rounded-full border border-transparent p-1 text-slate-500 transition hover:border-slate-300 hover:bg-white'
                            onClick={() => setDates((prev) => prev.filter((d) => d !== date))}
                            aria-label='Remove date'
                          >
                            <X className='h-3.5 w-3.5' />
                          </button>
                        </div>
                      ))
                    ) : (
                      <span className='text-xs italic text-slate-400'>No dates selected yet.</span>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {field.name !== 'extraWorkDay' && (
            <div className='col-span-12 md:col-span-6 space-y-5'>
              <Input
                label='Previous recorded time'
                name='recordedTime'
                value={formatTimeFromTimestamp(userTicketsHistory?.time) || ''}
                id='recorded-time'
                readonly
              />
              <div>
                <label className='mb-1 flex items-center gap-2 text-sm font-semibold text-slate-700'>
                  <Clock className='h-4 w-4 text-slate-500' />
                  {field.name === 'checkInTime' ? 'Correct check-in time'
                  : field.name === 'checkOutTime' ? 'Correct check-out time'
                  : field.name === 'breakInTime' ? 'Correct break-in time'
                  : field.name === 'breakOutTime' ? 'Correct break-out time'
                  : ''}
                </label>
                <input
                  type='time'
                  value={time || ''}
                  onChange={(e) => handleInputChange(e, 'time')}
                  step='60'
                  required
                  className='placeholder:text-slate-400 block w-full rounded-xl border border-slate-200/70 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200'
                />
              </div>
            </div>
          )}
        </div>
      )
    }

    return (
      <div className='space-y-4'>
        {(() => {
          const lockTitle =
            (selectedDepartment === 'MSI' && ['mouse', 'lcd'].includes(field.value || '')) ||
            selectedDepartment === 'Admin' ||
            selectedDepartment === 'HR'

          if (lockTitle) {
            return (
              <div className='flex w-full flex-col gap-1.5'>
                <label className='ml-1 text-sm font-semibold text-slate-700'>Ticket title</label>
                <input
                  id='title'
                  type='text'
                  name='title'
                  value={field.label}
                  readOnly
                  disabled
                  className='block w-full rounded-xl border border-slate-200/70 bg-slate-100 px-3 py-2 text-sm font-medium text-slate-500'
                />
              </div>
            )
          }

          return (
            <Input
              id='title'
              type='text'
              name='title'
              value={formData.title || field.label}
              label='Ticket title'
              placeholder='Summarize the request...'
              onChange={(e) => handleInputChange(e, 'title')}
              required
            />
          )
        })()}
        <div className='flex flex-col gap-1.5'>
          <label htmlFor='description' className='ml-1 text-sm font-semibold text-slate-700'>Description</label>
          <textarea
            id='description'
            name='description'
            value={formData.description || ''}
            onChange={(e) => handleInputChange(e, 'description')}
            placeholder='Provide additional context or clarification for this request.'
            rows={4}
            className='rounded-xl border border-slate-200/70 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200'
          />
        </div>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-slate-100'>
      <div className='mx-auto flex max-w-6xl flex-col gap-8 px-4 pb-16 pt-10 sm:px-6 lg:px-8'>
        <section className='overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-xl shadow-slate-900/20 sm:p-10'>
          <div className='flex flex-col gap-6 text-white lg:flex-row lg:items-center lg:justify-between'>
            <div className='space-y-3'>
              <p className='text-xs font-semibold uppercase tracking-[0.4em] text-slate-200/80'>Service Desk</p>
              <h1 className='text-3xl font-semibold sm:text-4xl'>Create a Ticket</h1>
              <p className='max-w-2xl text-sm text-slate-100/80'>Select the department that should own this request and provide the details we need to take action quickly.</p>
            </div>
            <div className='grid w-full gap-4 sm:grid-cols-3 lg:w-auto'>
              {departmentSummaries.map((dept) => (
                <div
                  key={dept.name}
                  className={`flex min-w-[140px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-5 py-4 text-center backdrop-blur transition ${
                    selectedDepartment === dept.name ? 'border-white/40 bg-white/20 shadow-lg shadow-white/10' : ''
                  }`}
                >
                  <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>{dept.name}</p>
                  <p className='mt-2 text-2xl font-semibold tracking-tight'>{dept.requestCount.toString().padStart(2, '0')}</p>
                  <p className='mt-1 text-[10px] uppercase tracking-[0.35em] text-slate-200/60'>Request types</p>
                </div>
              ))}
            </div>
            <Button
              icon={selectedDepartment ? 'arrow-right' : 'plus'}
              color='secondary'
              className='rounded-full px-6 py-2 text-sm font-semibold shadow-md shadow-slate-900/30'
              onClick={() => {
                if (!selectedDepartment) {
                  const firstDept = departmentSummaries[0]?.name
                  if (firstDept) setSelectedDepartment(firstDept)
                } else {
                  document.getElementById('ticket-form-area')?.scrollIntoView({ behavior: 'smooth' })
                }
              }}
            >
              {selectedDepartment ? 'Continue to request form' : 'Start a new ticket'}
            </Button>
          </div>
        </section>

        <section className='space-y-6 rounded-3xl border border-slate-200/70 bg-white/95 p-6 shadow-lg shadow-slate-900/10 backdrop-blur-sm sm:p-8'>
          <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
            <div className='space-y-1'>
              <h2 className='text-lg font-semibold text-slate-900'>Select department</h2>
              <p className='text-sm text-slate-500'>Pick the operational lane that should respond to this ticket.</p>
            </div>
            {selectedDepartment && (
              <Button
                variant='flat'
                size='sm'
                className='rounded-full bg-slate-100 text-sm font-semibold text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                onClick={() => {
                  setSelectedDepartment('')
                  setSelectedField('')
                  setFormData({})
                  setTime('')
                  setDates([])
                  setuserTicketsHistory({ time: '' })
                }}
              >
                Reset selection
              </Button>
            )}
          </div>

          {!selectedDepartment ? (
            <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
              {departmentSummaries.map((dept) => (
                <button
                  key={dept.name}
                  type='button'
                  onClick={() => setSelectedDepartment(dept.name)}
                  className='flex flex-col items-start gap-3 rounded-2xl border border-slate-200/70 bg-white px-5 py-4 text-left shadow-sm transition hover:border-slate-300 hover:shadow'
                >
                  <span className='inline-flex items-center gap-2 rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-slate-600'>
                    <ClipboardList className='h-3.5 w-3.5 text-slate-500' />
                    {dept.name}
                  </span>
                  <p className='text-sm text-slate-500'>Includes {dept.requestCount} tailored request templates.</p>
                </button>
              ))}
            </div>
          ) : (
            <div className='rounded-2xl border border-slate-200/70 bg-slate-50 px-4 py-3 text-sm font-semibold uppercase tracking-[0.35em] text-slate-600'>
              {selectedDepartment} department selected
            </div>
          )}

          {selectedDepartment && (
            <form id='ticket-form-area' onSubmit={handleSubmit} className='space-y-6'>
              <div className='space-y-2'>
                <label className='text-sm font-semibold text-slate-700'>Request type</label>
                <select
                  value={selectedField}
                  onChange={(e) => {
                    setSelectedField(e.target.value)
                    setFormData({})
                    setTime('')
                    setDates([])
                    setuserTicketsHistory({ time: '' })
                  }}
                  className='w-full rounded-xl border border-slate-200/70 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200'
                  required
                >
                  <option value=''>Choose a request template</option>
                  {departments[selectedDepartment].map((field) => (
                    <option key={field.value} value={field.value}>
                      {field.label}
                    </option>
                  ))}
                </select>
              </div>

              {selectedField && (
                <div className='rounded-2xl border border-slate-200/70 bg-white px-4 py-5 shadow-sm md:px-6 md:py-6'>
                  {renderField()}
                </div>
              )}

              <div className='flex justify-end'>
                <Button
                  type='submit'
                  disabled={!selectedField}
                  color='secondary'
                  icon='send'
                  iconPlacement='end'
                  className='rounded-full px-6 py-2 text-sm font-semibold'
                >
                  Submit request
                </Button>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  )
}

export default CreateTicketPage
