import { useEffect, useState } from 'react'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'
import FullCalendar from '@fullcalendar/react'
import { toast } from 'react-toastify'
import { useAuth } from '@src/hooks'
import { useHoliday } from '@src/hooks/useHoliday'

export const Holidays = () => {
  const { user } = useAuth()
  const { fetchAllHolidayRecord, holidayHistory, handleAddHoliday, handleDeleteHoliday, handleUpdateHoliday } = useHoliday()
  const [events, setEvents] = useState<{ id: any; title: string; date: string }[]>([])
  const adminRole = user?.roles?.[0]?.name === 'admin' || user?.roles?.[0]?.name === 'hr'

  useEffect(() => {
    fetchAllHolidayRecord('/holidays')
  }, [])

  useEffect(() => {
    setEvents(holidayHistory.map((holiday) => ({ id: holiday.id, title: holiday.name, date: holiday.date })))
  }, [holidayHistory])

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

  const renderEventContent = (eventInfo: { event: { id: string; title: string } }) => (
    <div className='flex items-center justify-between'>
      <span className='ml-1 capitalize'>{eventInfo.event.title}</span>
      {adminRole && (
        <div className='flex items-center'>
          <button
            onClick={(e) => {
              e.stopPropagation()
              handleAction('update', eventInfo.event.id, eventInfo.event.title)
            }}
            className='ml-2 text-blue-500 hover:text-blue-700'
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

  return (
    <div className={`mx-auto w-full max-w-screen-lg p-2 sm:p-4 md:p-6 lg:p-8 xl:p-10 ${!adminRole ? 'cursor-not-allowed' : ''}`}>
      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView='dayGridMonth'
        editable={false}
        selectable={adminRole}
        // dateClick={adminRole ? (info) => handleAction('add', info.dateStr) : undefined}
        events={events}
        dateClick={(info) => handleAction('add', info.dateStr)}
        eventContent={renderEventContent}
        headerToolbar={{ start: 'prev,next', center: 'title', end: 'prevYear,nextYear' }}
        aspectRatio={1.5}
      />
    </div>
  )
}
