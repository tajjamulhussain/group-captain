import { useEffect, useState } from 'react'
import dayGridPlugin from '@fullcalendar/daygrid'
// For day grid view
import interactionPlugin from '@fullcalendar/interaction'
import FullCalendar from '@fullcalendar/react'
import { toast } from 'react-toastify'
import { useAuth } from '@src/hooks'

interface Holiday {
  name: string
  date: string
}
// For date clicking

export const Holidays = () => {
  const { user } = useAuth()
  const [holidays, setHolidays] = useState<any[]>([])
  const [events, setEvents] = useState([
    { title: 'abendsoft holiday 1', date: '2025-02-20' },
    { title: 'abendsoft Event holiday', date: '2025-02-22' },
  ])

  // Assuming only admin can add events
  const adminRole = user?.roles[0].name === 'admin'

  const handleDateClick = (info: { dateStr: string }) => {
    if (adminRole) {
      const newEventTitle = prompt('Enter event title:', 'New Event')
      if (newEventTitle) {
        setEvents([...events, { title: newEventTitle, date: info.dateStr }])
      }
    } else {
      toast.error('You do not have permission to add events. ')
    }
  }
  const fetchHolidays = async () => {
    try {
      const response = await fetch('https://api.11holidays.com/v1/holidays?country=PK')
      const data = await response.json()
      const holidayEvents = data.map((holiday: Holiday) => ({
        title: holiday.name,
        date: holiday.date,
      }))
      setHolidays(holidayEvents)
      console.log('holidays', holidays)
    } catch (error) {
      console.error('Error fetching holidays:', error)
    }
  }

  useEffect(() => {
    fetchHolidays()
  }, [])

  return (
    <div className='mx-auto w-full max-w-screen-lg p-2 sm:p-4 md:p-6 lg:p-8 xl:p-10'>
      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView='dayGridMonth'
        editable={false}
        selectable={adminRole}
        events={holidays}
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
