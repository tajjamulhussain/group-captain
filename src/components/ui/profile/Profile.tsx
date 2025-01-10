import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { useOutsideClick } from '@src/hooks'
import { Divider } from '@src/components/ui/divider'
import { ProfileBody, ProfileButton, ProfileHead } from '@src/components/ui/profile'

interface ProfileProps {}

export const Profile: React.FC<ProfileProps> = () => {
  const [open, setOpen] = useState<boolean>(false)
  const { authenticatedUser, handleLogout } = useAuth()

  const navigate = useNavigate()
  const handleOnClick = () => {
    if (authenticatedUser.role === 'employee') {
      navigate('/profile')
    }
  }
  const ref = useRef<HTMLDivElement>(null)
  useOutsideClick(ref, () => setOpen(false))

  return (
    <div ref={ref} className='relative inline-flex'>
      <ProfileHead name={`${authenticatedUser.firstName}`} open={open} setOpen={setOpen} />

      <ProfileBody email={`${authenticatedUser.email}`} open={open}>
        <ProfileButton icon='user' as='button' onClick={handleOnClick}>
          My Profile
        </ProfileButton>
        <Divider />
        <ProfileButton icon='log-out' onClick={handleLogout}>
          Sign Out
        </ProfileButton>
        {authenticatedUser.role === 'admin' && (
          <Link to='/password-reset' className='block text-center text-sm text-blue-500 underline hover:text-blue-700'>
            Reset Password
          </Link>
        )}
      </ProfileBody>
    </div>
  )
}
