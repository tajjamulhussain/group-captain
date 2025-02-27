import { useState } from 'react'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'
import FullCalendar from '@fullcalendar/react'
import { toast } from 'react-toastify'
import { useAuth } from '@src/hooks'

interface Event {
  title: string
  date: string
}

export const Holidays = () => {
  const { user } = useAuth()
  // const [holidays, setHolidays] = useState<Event[]>([])

  const [events, setEvents] = useState<Event[]>([])

  const adminRole = user?.roles?.[0]?.name === 'admin'

  const handleDateClick = (info: { dateStr: string }) => {
    if (adminRole) {
      console.log('date str,,,..>>>', typeof info.dateStr)
      const newEventTitle = prompt('Enter event title:', 'New Event')
      if (newEventTitle) {
        setEvents((prevEvents) => [...prevEvents, { title: newEventTitle, date: info.dateStr }])
      }
    } else {
      toast.error('You do not have permission to add events.')
    }
  }

  return (
    <div className='mx-auto w-full max-w-screen-lg p-2 sm:p-4 md:p-6 lg:p-8 xl:p-10'>
      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView='dayGridMonth'
        editable={false}
        selectable={true}
        events={[...events]}
        dateClick={handleDateClick}
        headerToolbar={{
          start: 'prev,next',
          center: 'title',
          end: 'prevYear,nextYear',
        }}
        aspectRatio={1.5}
      />
    </div>
  )
}
