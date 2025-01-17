import { useEffect } from 'react'
import { useCheckin } from '@src/hooks/useCheckin'
import { Employement } from '@src/components/dashboard/employement/Employement'
import { Header } from '@src/components/dashboard/header/Header'
import { Requests } from '@src/components/dashboard/requests/Requests'
import { StaffTurnover } from '@src/components/dashboard/staffTurnover/StaffTurnover'
import { WorkFormat } from '@src/components/dashboard/workFormat/WorkFormat'

export const Dashboard = () => {
  const { fetchAllRecord } = useCheckin()

  useEffect(() => {
    fetchAllRecord('/users')
  }, [])

  return (
    <>
      <div className='space-y-5 font-primary'>
        <Header />
        <div className='grid grid-cols-12 gap-6'>
          <WorkFormat />
          <Employement />
          <Requests />
          <StaffTurnover />
        </div>
      </div>
    </>
  )
}
