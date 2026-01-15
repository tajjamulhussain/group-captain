import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { BirthdayCalendar } from '@src/components/calender/BirthdayCalendar'
import { LeaveHolidayCalendar } from '@src/components/calender/LeaveHolidayCalendar'

const page = () => {
  const [searchParams] = useSearchParams()
  const viewParam = searchParams.get('view')
  const [activeTab, setActiveTab] = useState<'birthdays' | 'leaves'>(
    viewParam === 'leaves' ? 'leaves' : 'birthdays'
  )

  useEffect(() => {
    // Update tab when URL parameter changes
    if (viewParam === 'leaves') {
      setActiveTab('leaves')
    } else if (viewParam === 'birthdays' || !viewParam) {
      setActiveTab('birthdays')
    }
  }, [viewParam])

  return (
    <div className='min-h-screen bg-slate-100'>
      <div className='mx-auto max-w-screen-2xl px-4 py-6 sm:px-6 lg:px-8'>
        {/* Tab Navigation */}
        <div className='mb-6 flex gap-4 border-b border-slate-200'>
          <button
            onClick={() => setActiveTab('birthdays')}
            className={`px-4 py-2 text-sm font-semibold transition-colors ${
              activeTab === 'birthdays'
                ? 'border-b-2 border-pink-500 text-pink-600'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            🎂 Birthdays
          </button>
          <button
            onClick={() => setActiveTab('leaves')}
            className={`px-4 py-2 text-sm font-semibold transition-colors ${
              activeTab === 'leaves'
                ? 'border-b-2 border-yellow-500 text-yellow-600'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            📅 Leaves & Holidays
          </button>
        </div>

        {/* Calendar Content */}
        <div className='rounded-2xl bg-white shadow-sm'>
          {activeTab === 'birthdays' ? <BirthdayCalendar /> : <LeaveHolidayCalendar />}
        </div>
      </div>
    </div>
  )
}

export default page
