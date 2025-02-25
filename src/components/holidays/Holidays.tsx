import { useState } from 'react'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'
import FullCalendar from '@fullcalendar/react'
import { toast } from 'react-toastify'
import { useAuth } from '@src/hooks'

// interface Holiday {
//   name: string
//   date: string
// }

interface Event {
  title: string
  date: string
}

export const Holidays = () => {
  const { user } = useAuth()
  // const [holidays, setHolidays] = useState<Event[]>([])
  const [events, setEvents] = useState<Event[]>([
    { title: 'Abendsoft Holiday 1', date: '2025-02-20' },
    { title: 'Abendsoft Event Holiday', date: '2025-02-22' },
  ])

  const adminRole = user?.roles?.[0]?.name === 'admin'

  const handleDateClick = (info: { dateStr: string }) => {
    if (adminRole) {
      const newEventTitle = prompt('Enter event title:', 'New Event')
      if (newEventTitle) {
        setEvents((prevEvents) => [...prevEvents, { title: newEventTitle, date: info.dateStr }])
      }
    } else {
      toast.error('You do not have permission to add events.')
    }
  }

  // const fetchHolidays = async () => {
  //   try {
  //     const response = await fetch('https://api.11holidays.com/v1/holidays?country=PK')
  //     if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`)

  //     const data: Holiday[] = await response.json()
  //     const holidayEvents: Event[] = data.map((holiday) => ({
  //       title: holiday.name,
  //       date: holiday.date,
  //     }))

  //     setHolidays(holidayEvents)
  //     console.log('Fetched holidays:', holidayEvents)
  //   } catch (error) {
  //     console.error('Error fetching holidays:', error)
  //     toast.error('Failed to load holidays.')
  //   }
  // }

  // useEffect(() => {
  //   fetchHolidays()
  // }, [])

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
