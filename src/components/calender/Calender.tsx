import { useEffect, useState } from 'react'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'
import FullCalendar from '@fullcalendar/react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuth } from '@src/hooks'
import { useHoliday } from '@src/hooks/useHoliday'
import { useLeave } from '@src/hooks/useLeave'

export const Calender = () => {
  const { user } = useAuth()
  const { fetchAllHolidayRecord, holidayHistory, handleAddHoliday, handleDeleteHoliday, handleUpdateHoliday } = useHoliday()

  const { leaveHistory, fetchAllLeaveRecord } = useLeave()
  const [events, setEvents] = useState<
    { id?: any; userid?: any; title: string; start: string; end?: string; backgroundColor?: string; extendedProps?: any }[]
  >([])

  const navigate = useNavigate()

  const adminRole = user?.roles?.[0]?.name === 'admin' || user?.roles?.[0]?.name === 'hr'
  const mangerRole = user?.roles?.[0]?.name === 'manager'

  useEffect(() => {
    fetchAllHolidayRecord('/holidays')
    if (adminRole || mangerRole) {
      fetchAllLeaveRecord('leaves/history')
    }
  }, [])
  console.log('leaveHistory', leaveHistory)

  useEffect(() => {
    if (adminRole) {
      const holidayEvents = holidayHistory.map((holiday) => ({
        id: holiday.id,
        title: holiday.name,
        start: holiday.date,
        // backgroundColor: '#f6c23e',
        extendedProps: { type: 'holiday' },
        className: 'holiday-event ',
      }))

      const approvedLeaves = leaveHistory.filter((leave) => leave.status === 'approved')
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
      console.log('leaveEvents', leaveEvents)
      setEvents([...holidayEvents, ...leaveEvents])
    } else {
      const holidayEvents = holidayHistory.map((holiday) => ({
        id: holiday.id,
        title: holiday.name,
        start: holiday.date,
        // backgroundColor: '#f6c23e',
        extendedProps: { type: 'holiday' },
        className: 'holiday-event ',
      }))

      setEvents(holidayEvents)
    }
  }, [adminRole, holidayHistory, leaveHistory])
  console.log('events', events)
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
        <div className='flex flex-col items-start rounded bg-yellow-200 pl-3 text-black'>
          <span
            className='cursor-pointer text-sm uppercase'
            onClick={() => navigate(`/users/user-data/?id=${eventInfo.event.extendedProps.useridd}`)}
          >
            {eventInfo.event.title}
          </span>
        </div>
      )
    }

    return (
      <div className='ml-1 items-center rounded-md text-sm max-xl:text-xs xl:flex'>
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
    <div className={`mx-auto w-full max-w-screen-2xl p-2 sm:p-4 md:p-6 lg:p-8 xl:p-10 ${!adminRole ? 'cursor-not-allowed' : ''}`}>
      <div className='overflow-x-auto'>
        <FullCalendar
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView='dayGridMonth'
          editable={false}
          selectable={adminRole}
          events={events} // Pass the combined events array
          dateClick={(info) => handleAction('add', info.dateStr)}
          eventContent={renderEventContent}
          headerToolbar={{ start: 'prev,next', center: 'title', end: 'prevYear,nextYear' }}
          aspectRatio={1.5}
          handleWindowResize={true}
        />
      </div>
    </div>
  )
}
