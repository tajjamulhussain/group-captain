import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@src/hooks'
// import { useHoliday } from '@src/hooks/useHoliday'
import { Divider } from '@src/components/ui/divider'
import { ProfileBody, ProfileButton, ProfileHead } from '@src/components/ui/profile'

interface ProfileProps {}

export const Profile: React.FC<ProfileProps> = () => {
  const [open, setOpen] = useState<boolean>(false)
  const { user, handleLogout } = useAuth()

  // const { fetchAllHolidayRecord, holidayHistory } = useHoliday()
  // useEffect(() => {
  //   fetchAllHolidayRecord('holidays')
  // }, [])
  // let holidayCount = holidayHistory.length
  // console.log('holidayHistory', holidayHistory)
  const navigate = useNavigate()

  const ref = useRef<HTMLDivElement>(null)
  // useOutsideClick(ref, () => setOpen(false))
  return (
    <div ref={ref} className='relative inline-flex'>
      <ProfileHead name={`${user?.firstName}`} open={open} setOpen={setOpen} image={user?.profilePic} />

      <ProfileBody email={`${user?.email}`} open={open}>
        <ProfileButton icon='calendar-1' onClick={() => navigate('calender')}>
          Calender
          {/* <h1 className='rounded-full px-2 font-mono text-sm'>{holidayCount}</h1> */}
        </ProfileButton>
        <Divider />

        <ProfileButton icon='lock' onClick={() => navigate('/password-reset')}>
          Reset Password
        </ProfileButton>
        <Divider />
        <ProfileButton icon='log-out' onClick={handleLogout}>
          Sign Out
        </ProfileButton>
      </ProfileBody>
    </div>
  )
}
