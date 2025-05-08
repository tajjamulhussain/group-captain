import { ChangeEvent, useCallback, useEffect, useRef, useState } from 'react'
import { createRecordApi } from '@src/api/endpoints'
import { Check, X } from 'lucide-react'
import { Env } from '@src/constants/environments'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { useProfile } from '@src/hooks/useProfile'
import { DatePick } from '@src/components/ui/datePick/DatePick'
import { Icon } from '@src/components/ui/icon'
import { Loader } from '@src/components/ui/loader'
import dp from '@src/assets/images/dpp.webp'

// Assuming you have a Spinner component

const { uploadUrl } = Env

const Page = () => {
  const [isUploading, setIsUploading] = useState(false)
  const [dob, setDob] = useState(false)
  const [dateOfBirth, setDateOfBirth] = useState('')
  const { user, setUser } = useAuth()
  const { fetchSingleRecord, handleUpdateRecord } = useCheckin()
  const profileData = useProfile()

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

  const handleDobChange = (date: any) => {
    setDateOfBirth(date.toString())
  }

  const handleSubmit = async () => {
    if (!dateOfBirth) {
      console.error('Date of birth is required.')
      return
    }

    const formattedDate = new Date(dateOfBirth).toString()
    await handleUpdateRecord(`users/${user?.id}`, { dateOfBirth: formattedDate })
    setUser({
      ...user!,
      dateOfBirth: formattedDate,
    })
    setDob(false)
  }

  return (
    <div className='rounded-lg default:bg-white'>
      {/* Profile Header */}
      <div className='relative flex items-center gap-4 px-2 py-5 sm:px-0'>
        <div
          className='absolute -left-2 top-3 z-10 cursor-pointer rounded-full bg-blue-700 p-1 text-white transition-all hover:scale-105'
          onClick={handleIconClick}
        >
          <Icon name='pencil' size={14} />
        </div>
        <input type='file' ref={fileInputRef} style={{ display: 'none' }} accept='image/*' onChange={handleChange} />
        <div className='relative h-32 w-32'>
          {isUploading ?
            <div className='flex h-full w-full items-center justify-center'>
              <Loader />
            </div>
          : <img
              src={user?.profilePic ? user?.profilePic : dp}
              alt={`${user?.firstName} ${user?.lastName}'s Avatar`}
              className='h-32 w-32 object-cover'
            />
          }
        </div>
        <div>
          <h2 className='text-3xl font-semibold capitalize'>
            {user?.firstName} {user?.lastName}
          </h2>
          <p className='capitalize'>{user?.designation}</p>
        </div>
      </div>

      <div className=''>
        {profileData.map((info) => (
          <div key={info.heading} className='space-y-4 py-3'>
            <h3 className='bg-black px-3 py-1 font-primary text-xl font-semibold text-white dark-theme:bg-white/95 dark-theme:text-black'>
              {info.heading}
            </h3>
            <ul className='grid grid-cols-12 gap-5 px-3 sm:px-1'>
              {info.userDetails.map((details) => (
                <li
                  className={` ${details.name === 'Date Of Birth' ? 'col-span-12' : 'col-span-6'} ${details.value || details.value === 'dateOfBirth' || details.value === 0 || details.name === 'Team Name' || details.name === 'Team Lead' || details.name === 'Manger' ? '' : 'hidden'}`}
                  key={details.id}
                >
                  <div>
                    <strong className='text-lg'> {details.name}</strong>
                    <div className={`flex items-center gap-2 ${details.name === 'Email' ? 'break-all' : ''}`}>
                      {(() => {
                        if (details.type === 'boolean') {
                          return details.value ? 'Allotted' : 'Not Allotted'
                        }
                        if (details.type === 'Enable Check') {
                          return details.value ? 'Enable' : 'Disabled'
                        }
                        return details.value
                      })()}

                      {details.name === 'Date Of Birth' && (
                        <>
                          {dob === false && (
                            <span
                              onClick={() => setDob(!dob)}
                              className='-mt-1 cursor-pointer rounded-full bg-blue-700 p-1 text-white'
                            >
                              <Icon name='pencil' size={11} />
                            </span>
                          )}

                          {dob && (
                            <div className='-mt-2 flex items-center justify-center gap-1'>
                              <DatePick
                                handleChange={(date: Date) => handleDobChange(date)}
                                label=''
                                placeholder=' Enter date of birth'
                                selectedDate={dateOfBirth}
                                name='dateOfBirth'
                              />

                              <span
                                onClick={() => setDob(false)}
                                className='-mb-1 cursor-pointer rounded-full bg-blue-700 p-1 text-white hover:bg-blue-800'
                                aria-label='Cancel'
                                title='Cancel'
                              >
                                <X size={12} />
                              </span>
                              <span
                                onClick={handleSubmit}
                                className='-mb-1 cursor-pointer rounded-full bg-blue-700 p-1 text-white hover:bg-blue-800'
                                aria-label='Confirm'
                                title='Confirm'
                              >
                                <Check size={12} />
                              </span>
                            </div>
                          )}
                        </>
                      )}
                    </div>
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
