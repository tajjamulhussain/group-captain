import { useEffect, useState, useCallback } from 'react'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'
import FullCalendar from '@fullcalendar/react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuth } from '@src/hooks'
import { useHoliday } from '@src/hooks/useHoliday'
import { useLeave } from '@src/hooks/useLeave'
import { getRecordsApi } from '@src/api/endpoints'

export const Calender = () => {
  const { user } = useAuth()
  const { fetchAllHolidayRecord, holidayHistory, handleAddHoliday, handleDeleteHoliday, handleUpdateHoliday } = useHoliday()

  const { allLeaveHistory, fetchAllLeaveRecord } = useLeave()
  const [events, setEvents] = useState<
    { id?: any; userid?: any; title: string; start: string; end?: string; backgroundColor?: string; extendedProps?: any }[]
  >([])
  const [birthdays, setBirthdays] = useState<any[]>([])
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth() + 1)
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear())

  const navigate = useNavigate()

  const adminRole = user?.roles?.[0]?.name === 'admin' || user?.roles?.[0]?.name === 'hr'

  const fetchBirthdays = useCallback(async (month: number, year: number) => {
    try {
      const res: any = await getRecordsApi(`users/celebration/birthdays?month=${month}&year=${year}`)
      console.log('Birthdays API response:', res)
      // Axios interceptor returns res.data directly, so res is { code: 200, message: "...", data: [...] }
      const birthdaysData = res?.data || []
      if (Array.isArray(birthdaysData)) {
        setBirthdays(birthdaysData)
        console.log(`✅ Loaded ${birthdaysData.length} birthdays for month ${month}, year ${year}`)
      } else {
        console.warn('Birthdays data is not an array:', birthdaysData)
        setBirthdays([])
      }
    } catch (error: any) {
      console.error('Failed to fetch birthdays:', error)
      setBirthdays([])
    }
  }, [])

  useEffect(() => {
    fetchAllHolidayRecord('/holidays')
    fetchAllLeaveRecord('leaves/allleavehistory')
    fetchBirthdays(currentMonth, currentYear)
  }, [fetchBirthdays, currentMonth, currentYear])

  useEffect(() => {
    const holidayEvents = holidayHistory.map((holiday) => ({
      id: holiday.id,
      title: holiday.name,
      start: holiday.date,
      // backgroundColor: '#f6c23e',
      extendedProps: { type: 'holiday' },
      className: 'holiday-event ',
    }))

    const approvedLeaves = allLeaveHistory.filter((leave) => leave.status === 'approved')
    const leaveEvents = approvedLeaves.map((leave) => ({
      title: leave.user.first_name,
      start: leave.start_date,
      // end: leave.end_date,
      // id: leave.user_id,
      end: new Date(new Date(leave.end_date).getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      className: 'leave-event',
      extendedProps: {
        type: 'leave',
        startDate: leave.start_date,
        endDate: leave.end_date,
        useridd: leave.user_id,
      },
    }))

    const birthdayEvents = birthdays
      .filter((birthday) => birthday.birthdayDate && birthday.firstName && birthday.lastName)
      .map((birthday) => ({
        id: `birthday-${birthday.id}`,
        title: `${birthday.firstName} ${birthday.lastName}'s Birthday`,
        start: birthday.birthdayDate,
        extendedProps: {
          type: 'birthday',
          userId: birthday.id,
          firstName: birthday.firstName,
          lastName: birthday.lastName,
          employeeId: birthday.employeeId,
          profilePic: birthday.profilePic,
        },
        className: 'birthday-event',
      }))

    setEvents([...holidayEvents, ...leaveEvents, ...birthdayEvents])
  }, [adminRole, holidayHistory, allLeaveHistory, birthdays])

  const handleAction = async (action: 'add' | 'delete' | 'update', eventId?: string, newTitle?: string) => {
    if (!adminRole) return

    try {
      if (action === 'add') {
        const title = prompt('Enter holiday name:', 'New Holiday')
        if (title) await handleAddHoliday('/holidays', { name: title, date: eventId })
      } else if (action === 'delete' && eventId) {
        if (window.confirm('Are you sure you want to delete this holiday?')) await handleDeleteHoliday(`holidays/${eventId}`)
      } else if (action === 'update' && eventId) {
        const title = prompt('Enter new holiday name:', newTitle)
        if (title) await handleUpdateHoliday(`holidays/${eventId}`, { name: title })
      }
      await fetchAllHolidayRecord('/holidays')
    } catch (error) {
      toast.error(`Failed to ${action} holiday. Please try again.`)
    }
  }

  const renderEventContent = (eventInfo: { event: { id: any; userid: any; title: string; extendedProps?: any } }) => {
    const { extendedProps } = eventInfo.event

    if (extendedProps?.type === 'leave') {
      return (
        <div
          className={`flex flex-col items-start truncate rounded bg-yellow-200 pl-3 text-black ${adminRole ? 'cursor-pointer' : 'cursor-not-allowed'}`}
        >
          <span
            className={`text-sm uppercase`}
            onClick={() => adminRole && navigate(`/users/user-data/?id=${eventInfo.event.extendedProps.useridd}`)}
          >
            {eventInfo.event.title}
          </span>
        </div>
      )
    }

    if (extendedProps?.type === 'birthday') {
      return (
        <div className='flex items-center truncate rounded bg-pink-100 pl-2 pr-2 text-black'>
          <span className='mr-1 text-sm'>🎂</span>
          <span className='text-xs font-medium'>{extendedProps.firstName} {extendedProps.lastName}</span>
        </div>
      )
    }

    return (
      <div className='ml-1 items-center whitespace-normal break-words rounded-md text-sm max-xl:text-xs xl:flex'>
        <span className='font-primary uppercase'>{eventInfo.event.title}</span>
        {adminRole && (
          <div className='flex w-full items-center'>
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleAction('update', eventInfo.event.id, eventInfo.event.title)
              }}
              className='ml-2 cursor-pointer'
            >
              ✏️
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleAction('delete', eventInfo.event.id)
              }}
              className='ml-2 mr-1 text-xl text-red-500 hover:text-red-700'
            >
              ×
            </button>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className={`mx-auto w-full max-w-screen-2xl p-2 sm:p-3 md:p-4 lg:p-5 xl:p-6 ${!adminRole ? 'cursor-not-allowed' : ''}`}>
      <div className='w-full overflow-hidden capitalize'>
        <FullCalendar
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView='dayGridMonth'
          editable={false}
          selectable={adminRole}
          events={events}
          dateClick={(info) => handleAction('add', info.dateStr)}
          eventContent={renderEventContent}
          datesSet={(dateInfo) => {
            // Update birthdays when calendar month/year changes
            const month = dateInfo.start.getMonth() + 1
            const year = dateInfo.start.getFullYear()
            if (month !== currentMonth || year !== currentYear) {
              setCurrentMonth(month)
              setCurrentYear(year)
              fetchBirthdays(month, year)
            }
          }}
          headerToolbar={{
            start: 'prev,next today',
            center: 'title',
            end: 'prevYear,nextYear',
          }}
          aspectRatio={1.5}
          buttonText={{
            today: 'Today', // Capitalizes the "Today" button
          }}
          height='auto' // Makes the calendar adjust its height automatically
          contentHeight='auto'
          windowResizeDelay={100} // Delay for resize handling
          views={{
            dayGridMonth: {
              titleFormat: { year: 'numeric', month: 'long' },
              dayHeaderFormat: { weekday: 'short' },
              dayMaxEvents: true, // Allows more events to show with "+X more"
            },
          }}
          initialDate={new Date()}
          nowIndicator={true}
          dayMaxEventRows={3} // Limits how many events show per day
          handleWindowResize={true}
          stickyHeaderDates={true}
        />
      </div>
    </div>
  )
}
