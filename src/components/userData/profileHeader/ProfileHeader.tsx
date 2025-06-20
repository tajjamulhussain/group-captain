import { useCheckin } from '@src/hooks/useCheckin'
import dp from '@src/assets/images/profile pic.webp'

const ProfileHeader = () => {
  const { userData } = useCheckin()
  return (
    <div className='flex items-center gap-4 px-3 py-5 md:px-0'>
      <img src={userData?.profile_pic || dp} alt='User Avatar' className='h-32 w-32 object-cover' />
      <div className=''>
        <h2 className='text-3xl font-semibold capitalize'>
          {userData?.first_name} {userData?.last_name}
        </h2>
        <p className='capitalize'> {userData?.designation} </p>
        <p className='capitalize'>{userData?.department?.description && userData?.department?.description}</p>
      </div>
    </div>
  )
}

export default ProfileHeader
