import { useEffect, useState } from 'react'
import { ChangeEvent, useRef } from 'react'
import { createRecordApi } from '@src/api/endpoints'
import { Env } from '@src/constants/environments'
import { useWorkFromHome } from '@src/hooks/useWorkFromHome'
import { Button } from '@src/components/ui/button'
import { DatePick } from '@src/components/ui/datePick/DatePick'
import { Input } from '@src/components/ui/input/Input'
import { formatDate, wfhInitialData } from '@src/components/workFromHome/workFromHomeForm/data'

export const WorkFromHomeForm = () => {
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const { files } = e.currentTarget
    if (files?.[0]) {
      const file = files[0]
      const validMime = file.type.startsWith('image/')
      const validExt = /\.(jpg|jpeg|png|gif|bmp|webp)$/i.test(file.name)
      if (!validMime || !validExt) {
        alert('Please upload a valid image file (jpg, jpeg, png, gif, bmp, webp).')
        return
      }
      setIsUploading(true)
      try {
        const response: any = await createRecordApi(
          'https://upload-service.abendltd.com/api/v1/uploads',
          { file, directory: 'wfh' },
          {
            headers: { 'Content-Type': 'multipart/form-data' },
          },
        )
        const fullUrl = Env.uploadUrl + response.data
        setWfhForm((prev) => ({ ...prev, file: fullUrl }))
      } catch (err) {
        console.error('Upload error:', err)
      } finally {
        setIsUploading(false)
      }
    }
  }
  const [wfhForm, setWfhForm] = useState(wfhInitialData)
  const [daysCount, setDaysCount] = useState(0)

  const { handleAddRecord, fetchSingleRecord } = useWorkFromHome()

  useEffect(() => {
    if (wfhForm.startDate && wfhForm.endDate) {
      const startDate = new Date(wfhForm.startDate)
      const endDate = new Date(wfhForm.endDate)

      if (!isNaN(startDate.getTime()) && !isNaN(endDate.getTime())) {
        if (endDate.getTime() >= startDate.getTime()) {
          const differenceInTime = endDate.getTime() - startDate.getTime()
          const differenceInDays = differenceInTime / (1000 * 60 * 60 * 24) + 1
          setDaysCount(differenceInDays)
        } else {
          setDaysCount(0)
        }
      } else {
        setDaysCount(0)
      }
    } else {
      setDaysCount(0)
    }
  }, [wfhForm.startDate, wfhForm.endDate])

  const handleChange = (e: any) => {
    if (e?.target) {
      const { name, value, type, checked } = e.target
      setWfhForm({
        ...wfhForm,
        [name]: type === 'checkbox' ? checked : value,
      })
    }
  }

  const handleJoinDate = (e: any) => {
    setWfhForm({ ...wfhForm, startDate: formatDate(e) })
  }

  const handleLastDate = (e: any) => {
    setWfhForm({ ...wfhForm, endDate: formatDate(e) })
  }

  const handleSubmit = async () => {
    await handleAddRecord('work-from-home/apply', wfhForm)
    await fetchSingleRecord(`work-from-home/my-work-from-home`)
  }

  return (
    <div className='px-2 md:px-0'>
      <div className='grid grid-cols-12 gap-4'>
        <div className='col-span-12 sm:col-span-6'>
          <DatePick
            handleChange={handleJoinDate}
            label='Start Date *'
            placeholder='Start Date'
            selectedDate={wfhForm?.startDate}
            name='startDate'
          />
        </div>

        <div className='col-span-12 sm:col-span-6'>
          <DatePick
            handleChange={handleLastDate}
            label='End Date *'
            placeholder='End Date'
            selectedDate={wfhForm?.endDate}
            name='endDate'
          />
        </div>
        <div className='col-span-12 sm:col-span-6'>
          <Input
            id='reason'
            name='reason'
            label='Reason'
            value={wfhForm.reason}
            required={true}
            placeholder='Select Reason'
            onChange={handleChange}
            maxLength={256}
          />
          <p className='mt-1 text-right font-sans text-sm italic text-gray-500'> {wfhForm?.reason?.length}/256</p>
        </div>

        <div className='col-span-12 space-y-1.5 sm:col-span-6'>
          <h5 className='ml-1 flex items-center justify-between text-nowrap font-sans text-sm tracking-wide text-foreground'>
            Days Count
          </h5>
          <p className='text-foreground-varient block w-full rounded-md border border-divider bg-content1 px-2 py-1.5 pl-4 capitalize text-foreground outline-none sm:text-sm sm:leading-6'>
            No of Days for work from home: <span className='font-bold'> {daysCount} </span>
          </p>
        </div>
        <div className='col-span-12 sm:col-span-6'>
          <input
            type='file'
            ref={fileInputRef}
            accept='image/*'
            onChange={handleFileChange}
            className='mt-1 block w-full cursor-pointer text-sm text-gray-500 file:mr-4 file:rounded-full file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-blue-700 hover:file:bg-blue-100'
          />
          {isUploading && <div className='mt-2 text-xs text-blue-600'>Uploading...</div>}
          {wfhForm.file && !isUploading && <div className='mt-1 text-xs text-green-600'>File uploaded!</div>}
        </div>
        <div className='col-span-12 mt-2 sm:col-span-6'>
          <label className='flex items-center space-x-3'>
            <span className=''>Equipment Required</span>
            <input
              type='checkbox'
              name='equipment'
              checked={wfhForm.equipment}
              onChange={handleChange}
              className='h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary'
            />
          </label>
        </div>
        <div className='col-span-12 mx-auto'>
          <Button shadow='sm' className='px-5' onClick={handleSubmit} size='xs' disabled={isUploading}>
            Apply Work From Home
          </Button>
        </div>
      </div>
    </div>
  )
}
