import { useRef, useState } from 'react'
import { useAuth } from '@src/hooks'
import { useOutsideClick } from '@src/hooks'
import { Button } from '@src/components/ui/button'
import { Divider } from '@src/components/ui/divider'
import { ProfileBody, ProfileHead } from '@src/components/ui/profile'

interface ProfileProps {}

export const Profile: React.FC<ProfileProps> = () => {
  const [open, setOpen] = useState<boolean>(false)
  const { authenticatedUser, handleLogout } = useAuth()

  const ref = useRef<HTMLDivElement>(null)
  useOutsideClick(ref, () => setOpen(false))

  return (
    <div ref={ref} className='relative inline-flex'>
      <ProfileHead name={`${authenticatedUser.firstName}`} open={open} setOpen={setOpen} />

      <ProfileBody email={`${authenticatedUser.email}`} open={open}>
        <Button
          size='xs'
          fullWidth
          icon='user'
          variant='outline'
          className='hover:bg-content2 hover:before:bg-content2 hover:border-content2 hover:text-content2-foreground justify-start'
        >
          My Profile
        </Button>
        <Divider />
        <Button
          size='xs'
          fullWidth
          icon='log-out'
          variant='outline'
          onClick={handleLogout}
          className='hover:bg-content2 hover:before:bg-content2 hover:border-content2 hover:text-content2-foreground justify-start'
        >
          Sign Out
        </Button>
      </ProfileBody>
    </div>
  )
}
