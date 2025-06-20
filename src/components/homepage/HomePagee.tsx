import { useEffect } from 'react'
import { useCelebration } from '@src/hooks/useCelebration'
import { useCheckin } from '@src/hooks/useCheckin'
import { Celebration } from '@src/components/homepage/celebration/celebration'
import { Employement } from '@src/components/homepage/employement/Employement'
import { Header } from '@src/components/homepage/header/Header'
import { Requests } from '@src/components/homepage/requests/Requests'
import { StaffTurnover } from '@src/components/homepage/staffTurnover/StaffTurnover'
import { WhosOut } from '@src/components/homepage/whosOut/whosOut'
import { WorkFormat } from '@src/components/homepage/workFormat/WorkFormat'

export const HomePagee = () => {
  const { fetchAllRecord } = useCheckin()
  const { fetchAllCelebrations } = useCelebration()
  const { fetchAllWhosOut } = useCelebration()
  console.log('HomePagee rendered')
  useEffect(() => {
    fetchAllRecord('users')
    fetchAllCelebrations('users/celebration/recent')
    fetchAllWhosOut('leaves/today-tomorrow')
    console.log('testing')
  }, [])

  return (
    <div className='space-y-5 font-primary'>
      <Header />
      <div className='grid grid-cols-12 gap-6'>
        <WorkFormat />
        <Employement />
        <Requests />
        <Celebration />
        <WhosOut />
        <StaffTurnover />
      </div>
    </div>
  )
}
