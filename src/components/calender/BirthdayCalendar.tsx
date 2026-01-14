import { useEffect, useState, useCallback, useRef } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'
import FullCalendar from '@fullcalendar/react'
import { getRecordsApi } from '@src/api/endpoints'
import { useAuth } from '@src/hooks'

export const BirthdayCalendar = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const monthParam = searchParams.get('month')
  const yearParam = searchParams.get('year')
  
  // Get current date
  const now = new Date()
  const currentMonthNum = now.getMonth() + 1 // 1-12
  const currentYearNum = now.getFullYear()
  
  const adminRole = user?.roles?.[0]?.name === 'admin' || user?.roles?.[0]?.name === 'hr'
  
  const [birthdays, setBirthdays] = useState<any[]>([])
  const [events, setEvents] = useState<
    { id?: any; title: string; start: string; allDay?: boolean; extendedProps?: any }[]
  >([])
  const [currentMonth, setCurrentMonth] = useState(
    monthParam ? parseInt(monthParam) : currentMonthNum
  )
  const [currentYear, setCurrentYear] = useState(
    yearParam ? parseInt(yearParam) : currentYearNum
  )
  
  // Use refs to prevent infinite loops
  const lastProcessedMonth = useRef<number | null>(null)
  const lastProcessedYear = useRef<number | null>(null)
  const isInitialized = useRef(false)

  const fetchBirthdays = useCallback(async (month: number, year: number) => {
    try {
      const res: any = await getRecordsApi(`users/celebration/birthdays?month=${month}&year=${year}`)
      console.log('🎂 Birthdays API response (full):', JSON.stringify(res, null, 2))
      console.log('🎂 Response type:', typeof res)
      console.log('🎂 Response keys:', res ? Object.keys(res) : 'null')
      
      // Axios interceptor returns res.data, so res is { code: 200, message: "...", data: [...] }
      // Try multiple possible response structures
      let birthdaysData = res?.data
      
      // If res.data is not an array, try other possible structures
      if (!Array.isArray(birthdaysData)) {
        if (Array.isArray(res)) {
          birthdaysData = res
        } else if (res?.result && Array.isArray(res.result)) {
          birthdaysData = res.result
        } else if (res?.birthdays && Array.isArray(res.birthdays)) {
          birthdaysData = res.birthdays
        }
      }
      
      console.log('🎂 Extracted birthdays data:', birthdaysData)
      console.log('🎂 Is array?', Array.isArray(birthdaysData))
      console.log('🎂 Data length:', birthdaysData?.length)
      
      if (Array.isArray(birthdaysData)) {
        if (birthdaysData.length > 0) {
          console.log('🎂 First birthday entry:', birthdaysData[0])
          console.log('🎂 First birthday has birthdayDate?', birthdaysData[0]?.birthdayDate)
          console.log('🎂 First birthday firstName?', birthdaysData[0]?.firstName)
          console.log('🎂 First birthday lastName?', birthdaysData[0]?.lastName)
        }
        setBirthdays(birthdaysData)
        console.log(`✅ Loaded ${birthdaysData.length} birthdays for month ${month}, year ${year}`)
      } else {
        console.warn('❌ Birthdays data is not an array:', birthdaysData, 'Type:', typeof birthdaysData)
        setBirthdays([])
      }
    } catch (error: any) {
      console.error('❌ Failed to fetch birthdays:', error)
      console.error('❌ Error details:', error?.response?.data || error?.message || error)
      setBirthdays([])
    }
  }, [])

  // Update month/year when URL params change (only once on mount or when params change)
  useEffect(() => {
    if (monthParam && yearParam) {
      const month = parseInt(monthParam)
      const year = parseInt(yearParam)
      if (month >= 1 && month <= 12 && year > 0) {
        if (month !== currentMonth || year !== currentYear) {
          console.log(`📅 Updating calendar to month ${month}, year ${year} from URL params`)
          setCurrentMonth(month)
          setCurrentYear(year)
        }
      }
    } else if (!isInitialized.current) {
      // If no URL params and not initialized, use current date
      const now = new Date()
      const month = now.getMonth() + 1
      const year = now.getFullYear()
      if (month !== currentMonth || year !== currentYear) {
        console.log(`📅 Setting calendar to current month ${month}, year ${year}`)
        setCurrentMonth(month)
        setCurrentYear(year)
      }
      isInitialized.current = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [monthParam, yearParam])

  // Fetch birthdays when month/year changes
  useEffect(() => {
    console.log(`📅 Month/Year changed - Fetching birthdays for Month: ${currentMonth}, Year: ${currentYear}`)
    console.log(`📅 Last processed: ${lastProcessedMonth.current}/${lastProcessedYear.current}`)
    
    // Only fetch if this is a new month/year (not already processed)
    if (lastProcessedMonth.current !== currentMonth || lastProcessedYear.current !== currentYear) {
      console.log(`📅 Fetching birthdays for new month: ${currentMonth}/${currentYear}`)
      lastProcessedMonth.current = currentMonth
      lastProcessedYear.current = currentYear
      fetchBirthdays(currentMonth, currentYear)
    } else {
      console.log(`📅 Already processed ${currentMonth}/${currentYear}, skipping fetch`)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentMonth, currentYear])

  useEffect(() => {
    console.log('🎂 Processing birthdays array:', birthdays)
    console.log('🎂 Birthdays count:', birthdays.length)
    console.log('🎂 Current month/year:', currentMonth, currentYear)
    
    // Don't filter by month/year - the API already returns birthdays for the requested month
    // Just process all birthdays that were returned
    // Only clear events if we explicitly have an empty array (not on initial load)
    if (birthdays.length === 0) {
      console.log('⚠️ No birthdays to process for current month')
      // Only clear events if we're sure this is a valid empty response (not initial state)
      // This prevents clearing events during navigation transitions
      setEvents([])
      return
    }
    
    const birthdayEvents = birthdays
      .filter((birthday) => {
        const hasDate = !!birthday.birthdayDate
        const hasFirstName = !!birthday.firstName
        const hasLastName = !!birthday.lastName
        const isValid = hasDate && hasFirstName && hasLastName
        
        if (!isValid) {
          console.warn('❌ Invalid birthday entry:', {
            id: birthday.id,
            hasDate,
            hasFirstName,
            hasLastName,
            birthdayDate: birthday.birthdayDate,
            firstName: birthday.firstName,
            lastName: birthday.lastName,
          })
        }
        return isValid
      })
      .map((birthday) => {
        // Ensure date is in YYYY-MM-DD format for FullCalendar
        let startDate = birthday.birthdayDate
        if (startDate && typeof startDate === 'string') {
          // If it includes time, extract just the date part
          startDate = startDate.split('T')[0]
          // Validate date format (should be YYYY-MM-DD)
          const dateRegex = /^\d{4}-\d{2}-\d{2}$/
          if (!dateRegex.test(startDate)) {
            console.warn('⚠️ Invalid date format:', startDate, 'for birthday:', birthday)
            return null
          }
        } else {
          console.warn('⚠️ No valid date found for birthday:', birthday)
          return null
        }
        
        const event = {
          id: `birthday-${birthday.id}`,
          title: `${birthday.firstName} ${birthday.lastName}`,
          start: startDate,
          allDay: true, // Birthdays are all-day events
          extendedProps: {
            type: 'birthday',
            userId: birthday.id,
            firstName: birthday.firstName,
            lastName: birthday.lastName,
            employeeId: birthday.employeeId,
            profilePic: birthday.profilePic,
          },
          className: 'birthday-event',
          backgroundColor: '#fbcfe8', // pink-200
          borderColor: '#f9a8d4', // pink-300
          textColor: '#000000',
        }
        return event
      })
      .filter((event) => event !== null) // Remove any null events from invalid dates

    console.log(`📅 Created ${birthdayEvents.length} birthday events out of ${birthdays.length} birthdays`)
    if (birthdayEvents.length > 0) {
      console.log('📅 First event:', {
        id: birthdayEvents[0].id,
        title: birthdayEvents[0].title,
        start: birthdayEvents[0].start,
        allDay: birthdayEvents[0].allDay,
      })
      console.log('📅 All events to set:', birthdayEvents.map(e => ({ id: e.id, title: e.title, start: e.start })))
    }
    console.log('📅 Setting events:', birthdayEvents.length, 'events')
    // Always set events, even if empty, to ensure calendar updates
    setEvents(birthdayEvents.length > 0 ? [...birthdayEvents] : [])
  }, [birthdays])

  // Debug: Log events when they change
  useEffect(() => {
    console.log('📆 Events state updated:', events.length, 'events')
    if (events.length > 0) {
      console.log('📆 Events summary:', events.map(e => ({ 
        id: e.id,
        title: e.title, 
        start: e.start,
        allDay: e.allDay,
        type: e.extendedProps?.type
      })))
      // Verify events are in the current month
      const currentMonthEvents = events.filter((event) => {
        if (event.start) {
          const eventDate = new Date(event.start)
          return eventDate.getMonth() + 1 === currentMonth && eventDate.getFullYear() === currentYear
        }
        return false
      })
      console.log(`📆 Events in current month (${currentMonth}/${currentYear}):`, currentMonthEvents.length)
    }
  }, [events, currentMonth, currentYear])

  const renderEventContent = (eventInfo: { event: { extendedProps?: any; title: string } }) => {
    const { extendedProps } = eventInfo.event

    if (extendedProps?.type === 'birthday') {
      return (
        <div
          className={`flex flex-col items-start truncate rounded bg-pink-200 pl-3 text-black ${adminRole ? 'cursor-pointer' : 'cursor-default'}`}
        >
          <span
            className={`text-sm uppercase font-medium`}
            onClick={() => adminRole && navigate(`/users/user-data/?id=${extendedProps.userId}`)}
          >
            {extendedProps.firstName} {extendedProps.lastName}
          </span>
        </div>
      )
    }

    return (
      <div className='ml-1 items-center whitespace-normal break-words rounded-md text-sm max-xl:text-xs xl:flex'>
        <span className='font-primary uppercase'>{eventInfo.event.title}</span>
      </div>
    )
  }

  return (
    <div className='mx-auto w-full max-w-screen-2xl p-2 sm:p-3 md:p-4 lg:p-5 xl:p-6'>
      <div className='mb-4'>
        <h2 className='text-2xl font-semibold text-slate-900'>Birthday Calendar</h2>
        <p className='mt-1 text-sm text-slate-600'>
          View all employee birthdays for the selected month
          {events.length > 0 && (
            <span className='ml-2 text-emerald-600 font-semibold'>
              ({events.length} {events.length === 1 ? 'birthday' : 'birthdays'} found)
            </span>
          )}
        </p>
        <p className='mt-1 text-xs text-slate-500'>
          Showing: {currentMonth}/{currentYear} | Birthdays loaded: {birthdays.length} | Events created: {events.length}
        </p>
      </div>
      <div className='w-full overflow-hidden capitalize'>
        <FullCalendar
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView='dayGridMonth'
          editable={false}
          selectable={false}
          events={events}
          eventContent={renderEventContent}
          eventDisplay='block'
          displayEventTime={false}
          eventDidMount={(arg) => {
            console.log('✅ Event mounted on calendar:', arg.event.title, 'Date:', arg.event.start, 'Type:', arg.event.extendedProps?.type)
          }}
          loading={(isLoading) => {
            console.log('📅 Calendar loading:', isLoading)
          }}
          eventChange={() => {
            console.log('📅 Events changed on calendar')
          }}
          eventSourceSuccess={(content) => {
            console.log('📅 Event source success:', content?.length || 0, 'events')
          }}
          datesSet={(dateInfo) => {
            // Lock calendar to current month - prevent navigation
            const viewStart = dateInfo.view.activeStart
            const month = viewStart.getMonth() + 1
            const year = viewStart.getFullYear()
            
            const now = new Date()
            const currentMonthNum = now.getMonth() + 1
            const currentYearNum = now.getFullYear()
            
            // If user tries to navigate away from current month, reset to current month
            if (month !== currentMonthNum || year !== currentYearNum) {
              console.log(`📅 Attempted navigation to ${month}/${year}, resetting to current month ${currentMonthNum}/${currentYearNum}`)
              // Force calendar back to current month
              const calendarApi = dateInfo.view.calendar
              calendarApi.gotoDate(new Date(currentYearNum, currentMonthNum - 1, 1))
              return
            }
            
            // Only update if it's the current month
            if (month !== currentMonth || year !== currentYear) {
              console.log(`📅 Setting to current month: ${month}/${year}`)
              lastProcessedMonth.current = month
              lastProcessedYear.current = year
              setCurrentMonth(month)
              setCurrentYear(year)
            }
          }}
          headerToolbar={{
            start: 'today',
            center: 'title',
            end: '',
          }}
          aspectRatio={1.5}
          buttonText={{
            today: 'Today',
          }}
          height='auto'
          contentHeight='auto'
          windowResizeDelay={100}
          views={{
            dayGridMonth: {
              titleFormat: { year: 'numeric', month: 'long' },
              dayHeaderFormat: { weekday: 'short' },
              dayMaxEvents: true,
            },
          }}
          initialDate={new Date(currentYear, currentMonth - 1, 1)}
          validRange={{
            start: (() => {
              const now = new Date()
              return new Date(now.getFullYear(), now.getMonth(), 1)
            })(),
            end: (() => {
              const now = new Date()
              return new Date(now.getFullYear(), now.getMonth() + 1, 0) // Last day of current month
            })(),
          }}
          navLinks={false}
          nowIndicator={true}
          dayMaxEventRows={3}
          handleWindowResize={true}
          stickyHeaderDates={true}
        />
      </div>
    </div>
  )
}

