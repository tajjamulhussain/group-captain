import { useEffect } from 'react'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { useEmpFeature } from '@src/hooks/useEmpFeature'
import { usePerformance } from '@src/hooks/usePerformance'
import OverallPerformance from '@src/components/progressReport/overallPerformance/OverallPerformance'
import ProfileHeader from '@src/components/userData/profileHeader/ProfileHeader'
import TopButtons from '@src/components/userData/topButtons/TopButtons'
import { UserInformations } from '@src/components/userData/userInformations/UserInformations'

const UserData = () => {
  const { user } = useAuth()

  const { fetchAllPerformanceRecord, PerformanceRecord } = usePerformance()
  const { fetchSingleRecord } = useCheckin()

  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')

  const { fetchEmpFeature } = useEmpFeature()

  useEffect(() => {
    if (id) fetchEmpFeature(`employment-history/${id}`)
  }, [id])

  useEffect(() => {
    fetchSingleRecord(`users/${id}`)
    fetchAllPerformanceRecord(`progress/${id}`)
  }, [])

  const userDataAcess = user?.roles.find((rol) => ['admin', 'hr', 'team', 'manager', 'accounts'].includes(rol.name))
  const hasPerformanceScore = typeof PerformanceRecord?.finalScore === 'number'

  return (
    <div className='min-h-screen bg-slate-100'>
      {userDataAcess && (
        <div className='mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-16 pt-10 sm:px-6 lg:px-8'>
          <div className='flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between'>
            <div className='space-y-2'>
              <p className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>People Operations</p>
              <h1 className='text-3xl font-semibold text-slate-900 sm:text-4xl'>Employee Overview</h1>
              <p className='max-w-2xl text-sm text-slate-600'>A consolidated profile with performance insights, employment milestones, and operational history for this colleague.</p>
            </div>
            <TopButtons />
          </div>

          <div className='grid gap-6 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]'>
            <ProfileHeader />
            <section className='flex flex-col rounded-3xl border border-slate-200/60 bg-white p-6 shadow-sm sm:p-8'>
              <div className='mb-6 space-y-2'>
                <p className='text-xs font-semibold uppercase tracking-wider text-slate-500'>Employment Performance</p>
                <h2 className='text-xl font-semibold text-slate-900 sm:text-2xl'>Performance Summary</h2>
                <p className='text-sm text-slate-600'>Composite score across attendance, leaves, and working hour compliance.</p>
              </div>

              <div className='flex flex-1 items-center justify-center rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-900 to-slate-800 p-8'>
                <OverallPerformance score={Number(hasPerformanceScore ? PerformanceRecord?.finalScore : 0)} />
              </div>

              {!hasPerformanceScore && (
                <p className='mt-4 text-center text-xs text-slate-500'>Performance data will be available after the first evaluation cycle.</p>
              )}
            </section>
          </div>

          <div className='grid gap-6 lg:grid-cols-2'>
            <UserInformations startIndex={0} endIndex={2} width='w-full' />
            <UserInformations startIndex={2} endIndex={4} width='w-full' />
          </div>

          <UserInformations startIndex={4} endIndex={5} width='w-full' />
          <UserInformations startIndex={5} endIndex={6} width='w-full' />
          <UserInformations startIndex={6} endIndex={7} width='w-full' />
          <UserInformations startIndex={7} endIndex={8} width='w-full' />
        </div>
      )}
    </div>
  )
}

export default UserData
