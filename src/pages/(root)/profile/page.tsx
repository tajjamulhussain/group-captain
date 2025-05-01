import { ChangeEvent, useCallback, useEffect, useRef, useState } from 'react'
import { createRecordApi } from '@src/api/endpoints'
// import { Pen } from 'lucide-react'
import { Env } from '@src/constants/environments'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { useProfile } from '@src/hooks/useProfile'
import { Icon } from '@src/components/ui/icon'
import dp from '@src/assets/images/dpp.webp'

const { uploadUrl } = Env

const Page = () => {
  const [isUploading, setIsUploading] = useState(false)
  const { user, setUser } = useAuth()
  const { fetchSingleRecord, handleUpdateRecord } = useCheckin()
  const profileData = useProfile()
  console.log(isUploading)

  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (user?.id) {
      fetchSingleRecord(`users/${user.id}`)
    }
  }, [])

  const handleIconClick = () => {
    fileInputRef.current?.click()
  }

  const handleChange = useCallback(
    async (e: ChangeEvent<HTMLInputElement>) => {
      const { files } = e.currentTarget
      if (files?.[0]) {
        setIsUploading(true)
        try {
          const response: any = await createRecordApi(
            'https://upload-service.abendltd.com/api/v1/uploads',
            { file: files[0], directory: 'profile' },
            {
              headers: { 'Content-Type': 'multipart/form-data' },
            },
          )

          const fullUrl = uploadUrl + response.data

          await handleUpdateRecord(`users/${user?.id}`, {
            profilePic: fullUrl,
          })

          setUser({
            ...user!,
            profilePic: fullUrl,
          })
        } catch (err) {
          console.error('Upload error:', err)
        } finally {
          setIsUploading(false)
        }
      }
    },
    [setUser, user],
  )

  if (!user) {
    return <div>Loading...</div>
  }

  return (
    <div className='rounded-lg default:bg-white'>
      {/* Profile Header */}
      <div className='relative flex items-center gap-4 py-5'>
        <div
          className='absolute -left-2 top-3 z-10 cursor-pointer rounded-full bg-blue-700 p-1 text-white transition-all hover:scale-105'
          onClick={handleIconClick}
        >
          <Icon name='pencil' size={14} />
        </div>
        <input type='file' ref={fileInputRef} style={{ display: 'none' }} accept='image/*' onChange={handleChange} />
        <img
          src={user.profilePic ? user.profilePic : dp}
          alt={`${user.firstName} ${user.lastName}'s Avatar`}
          className='h-32 w-32 object-cover'
        />
        <div>
          <h2 className='text-3xl font-semibold capitalize'>
            {user.firstName} {user.lastName}
          </h2>
          <p className='capitalize'>{user.designation}</p>
        </div>
      </div>

      <div className=''>
        {profileData.map((info) => (
          <div key={info.heading} className='space-y-4 py-3'>
            <h3 className='bg-black px-3 py-1 font-primary text-xl font-semibold text-white dark-theme:bg-white/95 dark-theme:text-black'>
              {info.heading}
            </h3>
            <ul className='grid grid-cols-12 gap-5'>
              {info.userDetails.map((details) => (
                <li className={`col-span-6 ${details.value ? '' : 'hidden'}`} key={details.id}>
                  <div>
                    <strong className='text-lg'> {details.name}</strong>
                    <p className='flex gap-2'>
                      {(() => {
                        if (details.type === 'boolean') {
                          return details.value ? 'Allotted' : 'Not Allotted'
                        }
                        if (details.type === 'Enable Check') {
                          return details.value ? 'Enable' : 'Disabled'
                        }
                        return details.value
                      })()}

                      {/* {details.name === 'dateOfBirth' && (
                        <span className='rounded-full bg-blue-700 p-1 text-white'>
                          <Icon name='pencil' size={14} />
                        </span>
                      )} */}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Page
