import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@src/hooks'
// import { useHoliday } from '@src/hooks/useHoliday'
import { Divider } from '@src/components/ui/divider'
import { ProfileBody, ProfileButton, ProfileHead } from '@src/components/ui/profile'

interface ProfileProps {}

export const Profile: React.FC<ProfileProps> = () => {
  const [open, setOpen] = useState<boolean>(false)
  const { user, handleLogout } = useAuth()
  const navigate = useNavigate()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // console.log('Clicked element:', event.target) // Debug
      if (ref.current && !ref.current.contains(event.target as Node)) {
        // console.log('Outside click detected') // Debug
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return (
    <div ref={ref} className='relative inline-flex'>
      <ProfileHead
        name={`${user?.firstName}`}
        open={open}
        setOpen={(value) => {
          setOpen(value)
          // console.log('Dropdown toggled:', value) // Debug
        }}
        image={user?.profilePic}
      />
      <ProfileBody email={`${user?.email}`} open={open}>
        <ProfileButton icon='calendar-1' className='hover:text-foreground' onClick={() => navigate('calender')}>
          Calender
        </ProfileButton>
        <Divider />
        <ProfileButton icon='lock' className='hover:text-foreground' onClick={() => navigate('/password-reset')}>
          Reset Password
        </ProfileButton>
        <Divider />
        <ProfileButton icon='log-out' className='hover:text-foreground' onClick={handleLogout}>
          Sign Out
        </ProfileButton>
      </ProfileBody>
    </div>
  )
}
