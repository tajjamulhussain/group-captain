import { ChangeEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react'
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
import { Heading } from '@src/components/userData/heading/Heading'
import { formatDate, formatedDate } from '@src/components/functions/functions'
import { toast } from 'react-toastify'

const { uploadUrl } = Env

const Page = () => {
  const [isUploading, setIsUploading] = useState(false)
  const [dob, setDob] = useState(false)
  const [dateOfBirth, setDateOfBirth] = useState<string>('')
  const [isEditingBankInfo, setIsEditingBankInfo] = useState(false)
  const [bankInfo, setBankInfo] = useState({
    bankName: '',
    accountNumber: '',
    accountTitle: '',
    iban: '',
    branchCode: '',
    branchName: '',
  })
  const { user, setUser } = useAuth()
  const { fetchSingleRecord, handleUpdateRecord, userData } = useCheckin()
  const profileData = useProfile()

  const fileInputRef = useRef<HTMLInputElement>(null)

  // Fetch user data only once when component mounts or user.id changes
  useEffect(() => {
    if (user?.id) {
      fetchSingleRecord(`users/${user.id}`)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]) // Only depend on user.id, not fetchSingleRecord (it's stable now)

  // Sync userData from API with user in auth context to include bank info
  // Only update if bank data actually changed to prevent infinite loops
  useEffect(() => {
    if (userData && user) {
      // Check if bank data actually changed before updating
      const bankDataChanged =
        userData.bank_name !== user.bankName ||
        userData.account_number !== user.accountNumber ||
        userData.account_title !== user.accountTitle ||
        userData.iban !== user.iban ||
        userData.branch_code !== user.branchCode ||
        userData.branch_name !== user.branchName

      if (bankDataChanged) {
        setUser((prev) =>
          prev
            ? {
                ...prev,
                bankName: userData.bank_name || prev.bankName,
                accountNumber: userData.account_number || prev.accountNumber,
                accountTitle: userData.account_title || prev.accountTitle,
                iban: userData.iban || prev.iban,
                branchCode: userData.branch_code || prev.branchCode,
                branchName: userData.branch_name || prev.branchName,
              }
            : prev,
        )
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userData]) // Remove setUser from dependencies (it's stable from useState)

  useEffect(() => {
    if (user?.dateOfBirth) {
      setDateOfBirth(user.dateOfBirth)
    }
  }, [user?.dateOfBirth])

  useEffect(() => {
    // Only update bankInfo when not editing to prevent resetting form while user is typing
    if (user && !isEditingBankInfo) {
      setBankInfo({
        bankName: user.bankName || '',
        accountNumber: user.accountNumber || '',
        accountTitle: user.accountTitle || '',
        iban: user.iban || '',
        branchCode: user.branchCode || '',
        branchName: user.branchName || '',
      })
    }
  }, [user, isEditingBankInfo])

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

          setUser((prev) =>
            prev
              ? {
                  ...prev,
                  profilePic: fullUrl,
                }
              : prev,
          )
          toast.success('Profile photo updated')
        } catch (error: any) {
          toast.error(error?.response?.data?.message || 'Failed to upload profile photo. Please try again.')
        } finally {
          setIsUploading(false)
        }
      }
    },
    [handleUpdateRecord, setUser, user?.id],
  )

  const handleDobChange = (date: Date | null) => {
    if (!date) {
      setDateOfBirth('')
      return
    }
    setDateOfBirth(formatedDate(date))
  }

  const handleSubmit = async () => {
    if (!dateOfBirth) {
      toast.warning('Please select your date of birth before saving.')
      return
    }

    try {
      await handleUpdateRecord(`users/${user?.id}`, { dateOfBirth })
      setUser((prev) =>
        prev
          ? {
              ...prev,
              dateOfBirth,
            }
          : prev,
      )
      toast.success('Date of birth updated successfully')
      setDob(false)
    } catch (error: any) {
      toast.error(error?.response?.data?.message || 'Unable to update date of birth. Please try again later.')
    }
  }

  const handleBankInfoChange = (field: string, value: string) => {
    setBankInfo((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleBankInfoSubmit = async () => {
    try {
      await handleUpdateRecord(`users/${user?.id}`, {
        bankName: bankInfo.bankName || null,
        accountNumber: bankInfo.accountNumber || null,
        accountTitle: bankInfo.accountTitle || null,
        iban: bankInfo.iban || null,
        branchCode: bankInfo.branchCode || null,
        branchName: bankInfo.branchName || null,
      })
      setUser((prev) =>
        prev
          ? {
              ...prev,
              bankName: bankInfo.bankName || null,
              accountNumber: bankInfo.accountNumber || null,
              accountTitle: bankInfo.accountTitle || null,
              iban: bankInfo.iban || null,
              branchCode: bankInfo.branchCode || null,
              branchName: bankInfo.branchName || null,
            }
          : prev,
      )
      // Message is already shown by handleUpdateRecord from backend response
      setIsEditingBankInfo(false)
    } catch (error: any) {
      toast.error(error?.response?.data?.message || 'Unable to update bank information. Please try again later.')
    }
  }

  const handleBankInfoCancel = () => {
    setBankInfo({
      bankName: user?.bankName || '',
      accountNumber: user?.accountNumber || '',
      accountTitle: user?.accountTitle || '',
      iban: user?.iban || '',
      branchCode: user?.branchCode || '',
      branchName: user?.branchName || '',
    })
    setIsEditingBankInfo(false)
  }

  const profileHighlights = useMemo(
    () => [
      { label: 'Employee ID', value: user?.employeeId || '—' },
      { label: 'Department', value: user?.department?.name || 'Not Assigned' },
      { label: 'Employment Status', value: user?.employeeStatus || '—' },
    ],
    [user?.department?.name, user?.employeeId, user?.employeeStatus],
  )

  const employmentMilestones = useMemo(
    () => [
      { label: 'Designation', value: user?.designation || '—' },
      { label: 'Employment Type', value: user?.employmentType || '—' },
      { label: 'Joining Date', value: formatDate(user?.joiningDate) || '—' },
      { label: 'Working Days', value: user?.addWorkingDays || '—' },
    ],
    [user?.addWorkingDays, user?.designation, user?.employmentType, user?.joiningDate],
  )

  const formatDetailValue = (details: (typeof profileData)[number]['userDetails'][number]) => {
    if (details.type === 'boolean') {
      return details.value ? 'Allotted' : 'Not Allotted'
    }
    if (details.type === 'Enable Check') {
      return details.value ? 'Enable' : 'Disabled'
    }
    if (details.value === null || details.value === undefined || details.value === '') {
      return '—'
    }
    return details.value
  }

  return (
    <div className='min-h-screen bg-slate-100 pb-16 pt-8'>
      <div className='mx-auto flex max-w-5xl flex-col gap-8 px-4 sm:px-6 lg:px-8'>
        <section className='relative overflow-hidden rounded-3xl border border-slate-200/70 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 text-white shadow-xl shadow-slate-900/20 sm:p-8'>
          <div className='absolute inset-0 opacity-40' style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.18) 0, transparent 45%)' }} />
          <div className='relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between'>
            <div className='flex items-center gap-6'>
              <div className='relative h-28 w-28 overflow-hidden rounded-2xl border-2 border-white/20 shadow-lg sm:h-32 sm:w-32'>
                <input type='file' ref={fileInputRef} className='hidden' accept='image/*' onChange={handleChange} />
                {isUploading ? (
                  <div className='flex h-full w-full items-center justify-center bg-white/10'>
                    <Loader />
                  </div>
                ) : (
                  <img
                    src={user?.profilePic ? user.profilePic : dp}
                    alt={`${user?.firstName || ''} ${user?.lastName || ''}`.trim() || 'Employee portrait'}
                    className='h-full w-full object-cover'
                  />
                )}
                <button
                  type='button'
                  onClick={handleIconClick}
                  className='absolute bottom-2 right-2 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur transition hover:bg-white/40'
                  aria-label='Update profile picture'
                >
                  <Icon name='pencil' size={16} className='text-white' />
                </button>
              </div>
              <div className='space-y-2'>
                <p className='text-xs font-semibold uppercase tracking-[0.3em] text-white/70'>Employee Profile</p>
                <h1 className='text-3xl font-semibold capitalize sm:text-4xl'>
                  {user?.firstName} {user?.lastName}
                </h1>
                <p className='text-sm text-white/70'>{user?.designation || 'Team Member at Abendsoft'}</p>
              </div>
            </div>

            <div className='grid gap-3 sm:grid-cols-3'>
              {profileHighlights.map((item) => (
                <div key={item.label} className='rounded-2xl border border-white/15 bg-white/10 p-4 text-left'>
                  <p className='text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70'>{item.label}</p>
                  <p className='mt-2 text-base font-semibold text-white'>{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className='relative z-10 mt-6 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2'>
            {employmentMilestones.map((item) => (
              <div key={item.label} className='rounded-2xl border border-white/10 bg-white/5 p-4'>
                <p className='text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70'>{item.label}</p>
                <p className='mt-2 text-base font-semibold text-white'>{item.value}</p>
              </div>
            ))}
          </div>
        </section>

        {profileData.map((info) => (
          <section
            key={info.heading}
            className='rounded-3xl border border-slate-200/70 bg-white/80 p-6 shadow-sm backdrop-blur transition-all duration-300 hover:border-slate-300 hover:shadow-lg'
          >
            <Heading heading={info.heading} />

            <ul className='mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2'>
              {info.userDetails.map((details) => (
                <li key={details.id} className={details.name === 'Date Of Birth' ? 'sm:col-span-2' : ''}>
                  <div className='group rounded-2xl border border-slate-200/60 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-md'>
                    <p className='text-xs font-semibold uppercase tracking-[0.2em] text-slate-500'>{details.name}</p>
                    <div className={`mt-3 flex flex-col gap-3 text-lg font-semibold text-slate-900 ${details.name === 'Email' ? 'break-all' : ''}`}>
                      <span>{formatDetailValue(details)}</span>

                      {details.name === 'Date Of Birth' && (
                        <div className='flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3 text-sm font-normal text-slate-600'>
                          <div className='flex items-center justify-between'>
                            <span className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>Update Date of Birth</span>
                            {!dob && (
                              <button
                                type='button'
                                onClick={() => setDob(true)}
                                className='flex items-center gap-1 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white transition hover:bg-slate-700'
                              >
                                <Icon name='pencil' size={12} />
                                Edit
                              </button>
                            )}
                          </div>

                          {dob && (
                            <div className='flex flex-col gap-3'>
                              <DatePick
                                handleChange={handleDobChange}
                                label=''
                                placeholder='Select your date of birth'
                                selectedDate={dateOfBirth || null}
                                name='dateOfBirth'
                              />
                              <div className='flex items-center justify-end gap-2'>
                                <button
                                  type='button'
                                  onClick={() => {
                                    setDob(false)
                                    setDateOfBirth(user?.dateOfBirth || '')
                                  }}
                                  className='flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900'
                                >
                                  <X size={12} />
                                  Cancel
                                </button>
                                <button
                                  type='button'
                                  onClick={handleSubmit}
                                  className='flex items-center gap-1 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white transition hover:bg-slate-700'
                                >
                                  <Check size={12} />
                                  Save
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              ))}
              {info.heading === 'Bank Information' && (
                <li className='sm:col-span-2'>
                  <div className='flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3 text-sm font-normal text-slate-600'>
                    <div className='flex items-center justify-between'>
                      <span className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>Update Bank Information</span>
                      {!isEditingBankInfo && (
                        <button
                          type='button'
                          onClick={() => {
                            // Initialize form with current user bank info when starting to edit
                            setBankInfo({
                              bankName: user?.bankName || '',
                              accountNumber: user?.accountNumber || '',
                              accountTitle: user?.accountTitle || '',
                              iban: user?.iban || '',
                              branchCode: user?.branchCode || '',
                              branchName: user?.branchName || '',
                            })
                            setIsEditingBankInfo(true)
                          }}
                          className='flex items-center gap-1 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white transition hover:bg-slate-700'
                        >
                          <Icon name='pencil' size={12} />
                          Edit
                        </button>
                      )}
                    </div>

                    {isEditingBankInfo && (
                      <div className='flex flex-col gap-3'>
                        <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
                          <div>
                            <label className='mb-1 block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500'>Bank Name</label>
                            <input
                              type='text'
                              value={bankInfo.bankName}
                              onChange={(e) => handleBankInfoChange('bankName', e.target.value)}
                              className='w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-400 focus:outline-none'
                              placeholder='Enter bank name'
                            />
                          </div>
                          <div>
                            <label className='mb-1 block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500'>Account Number</label>
                            <input
                              type='text'
                              value={bankInfo.accountNumber}
                              onChange={(e) => handleBankInfoChange('accountNumber', e.target.value)}
                              className='w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-400 focus:outline-none'
                              placeholder='Enter account number'
                            />
                          </div>
                          <div>
                            <label className='mb-1 block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500'>Account Title</label>
                            <input
                              type='text'
                              value={bankInfo.accountTitle}
                              onChange={(e) => handleBankInfoChange('accountTitle', e.target.value)}
                              className='w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-400 focus:outline-none'
                              placeholder='Enter account title'
                            />
                          </div>
                          <div>
                            <label className='mb-1 block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500'>IBAN</label>
                            <input
                              type='text'
                              value={bankInfo.iban}
                              onChange={(e) => handleBankInfoChange('iban', e.target.value)}
                              className='w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-400 focus:outline-none'
                              placeholder='Enter IBAN'
                            />
                          </div>
                          <div>
                            <label className='mb-1 block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500'>Branch Code</label>
                            <input
                              type='text'
                              value={bankInfo.branchCode}
                              onChange={(e) => handleBankInfoChange('branchCode', e.target.value)}
                              className='w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-400 focus:outline-none'
                              placeholder='Enter branch code'
                            />
                          </div>
                          <div>
                            <label className='mb-1 block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500'>Branch Name</label>
                            <input
                              type='text'
                              value={bankInfo.branchName}
                              onChange={(e) => handleBankInfoChange('branchName', e.target.value)}
                              className='w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-400 focus:outline-none'
                              placeholder='Enter branch name'
                            />
                          </div>
                        </div>
                        <div className='flex items-center justify-end gap-2'>
                          <button
                            type='button'
                            onClick={handleBankInfoCancel}
                            className='flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900'
                          >
                            <X size={12} />
                            Cancel
                          </button>
                          <button
                            type='button'
                            onClick={handleBankInfoSubmit}
                            className='flex items-center gap-1 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white transition hover:bg-slate-700'
                          >
                            <Check size={12} />
                            Save
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </li>
              )}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}

export default Page
