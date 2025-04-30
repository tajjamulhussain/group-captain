import { Celebration } from '@src/components/homepage/celebration/celebration'
import { Employement } from '@src/components/homepage/employement/Employement'
import { Header } from '@src/components/homepage/header/Header'
import { Requests } from '@src/components/homepage/requests/Requests'
import { StaffTurnover } from '@src/components/homepage/staffTurnover/StaffTurnover'
import { WhosOut } from '@src/components/homepage/whosOut/whosOut'
import { WorkFormat } from '@src/components/homepage/workFormat/WorkFormat'

export const HomePagee = () => {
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
