import { useEffect } from 'react'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { Employement } from '@src/components/admin/dashboard/employement/Employement'
import { Header } from '@src/components/admin/dashboard/header/Header'
import { Requests } from '@src/components/admin/dashboard/requests/Requests'
import { StaffTurnover } from '@src/components/admin/dashboard/staffTurnover/StaffTurnover'
import { WorkFormat } from '@src/components/admin/dashboard/workFormat/WorkFormat'

export const Dashboard = () => {
  const { authenticatedUser } = useAuth()
  console.log(authenticatedUser)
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
