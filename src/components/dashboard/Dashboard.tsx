// import { useEffect } from 'react'
import { useEffect } from 'react'
import { ChevronDown, TrendingDown, TrendingUp } from 'lucide-react'
import { useCheckin } from '@src/hooks/useCheckin'
// import { useCheckin } from '@src/hooks/useCheckin'
import { Card } from '@src/components/dashboard/card/Card'
import { Employement } from '@src/components/dashboard/employement/Employement'
import { Requests } from '@src/components/dashboard/requests/Requests'
import { StaffTurnover } from '@src/components/dashboard/staffTurnover/StaffTurnover'
import { WorkFormat } from '@src/components/dashboard/workFormat/WorkFormat'

export const Dashboard = () => {
  const { fetchAllRecord, allUsers } = useCheckin()

  useEffect(() => {
    fetchAllRecord('/users')
  }, [])
  const value = Array.isArray(allUsers) ? allUsers.filter((user) => user?.role === 'employee').length : 0
  return (
    <>
      <div className='space-y-5'>
        <h1>dashboard</h1>
        <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4'>
          <Card No={value.toLocaleString()} heading='Total employees' percentage='+15%' icon={<TrendingUp />} />
          <Card No='24' heading='Number of leave' percentage='-10%' icon={<TrendingDown />} trendDown={true} />
          <Card No='27' heading='New employees' percentage='+12%' icon={<TrendingUp />} />
          <Card No='80%' heading='Happiness Rate' percentage='-12%' icon={<TrendingDown />} trendDown={true} />
        </div>
        {/* working format */}
        <div className='grid grid-cols-12 gap-6'>
          <WorkFormat />
          <Employement />
          <Requests />
        </div>
        <div className='grid grid-cols-12'>
          <div className='col-span-12 rounded-lg border p-5 shadow-lg sm:col-span-6'>
            <div className='flex items-center justify-between'>
              <h3 className='text-center font-primary text-lg font-extrabold'>Staff Turnover</h3>
              <p className='flex items-center gap-1 text-sm font-semibold text-[#b3b9c0]'>
                <span>Mar-Nov,2025</span>
                <span>
                  <ChevronDown className='' size={18} />
                </span>
              </p>
            </div>
            <StaffTurnover />
          </div>
        </div>
      </div>
    </>
  )
}
