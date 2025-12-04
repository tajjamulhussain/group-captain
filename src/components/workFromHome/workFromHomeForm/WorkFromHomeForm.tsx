import { useEffect, useState } from 'react'
import { ChangeEvent, useRef } from 'react'
import { createRecordApi } from '@src/api/endpoints'
import { Env } from '@src/constants/environments'
import { useWorkFromHome } from '@src/hooks/useWorkFromHome'
import { Button } from '@src/components/ui/button'
import { DatePick } from '@src/components/ui/datePick/DatePick'
import { Input } from '@src/components/ui/input/Input'
import { formatDate, wfhInitialData } from '@src/components/workFromHome/workFromHomeForm/data'

interface WorkFromHomeFormProps {
  handleWfhData?: () => void
}

export const WorkFromHomeForm = ({ handleWfhData }: WorkFromHomeFormProps) => {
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
    handleWfhData?.()
    setWfhForm(wfhInitialData)
  }

  return (
    <div className='space-y-6'>
      <div className='grid grid-cols-12 gap-6'>
        <div className='col-span-12 sm:col-span-6 lg:col-span-4'>
          <DatePick
            handleChange={handleJoinDate}
            label='Start Date *'
            placeholder='Start Date'
            selectedDate={wfhForm?.startDate}
            name='startDate'
          />
        </div>

        <div className='col-span-12 sm:col-span-6 lg:col-span-4'>
          <DatePick
            handleChange={handleLastDate}
            label='End Date *'
            placeholder='End Date'
            selectedDate={wfhForm?.endDate}
            name='endDate'
          />
        </div>

        <div className='col-span-12 lg:col-span-4'>
          <div className='space-y-2'>
            <label className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>Days Count</label>
            <div className='rounded-2xl border border-slate-200/70 bg-slate-50/80 px-4 py-3.5'>
              <p className='text-sm font-medium text-slate-600'>
                No of Days for WFH{' '}
                <span className='ml-2 text-lg font-semibold text-slate-900'>{daysCount}</span>
              </p>
            </div>
          </div>
        </div>

        <div className='col-span-12 sm:col-span-6 lg:col-span-6'>
          <Input
            id='reason'
            name='reason'
            label='Reason'
            value={wfhForm.reason}
            required={true}
            placeholder='Enter reason for work from home'
            onChange={handleChange}
            maxLength={256}
          />
          <p className='mt-1 text-right text-xs italic text-slate-500'>{wfhForm?.reason?.length}/256</p>
        </div>

        <div className='col-span-12 sm:col-span-6 lg:col-span-6'>
          <div className='space-y-2'>
            <label className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>Upload File</label>
            <input
              type='file'
              ref={fileInputRef}
              accept='image/*'
              onChange={handleFileChange}
              className='block w-full cursor-pointer rounded-2xl border border-slate-200/70 bg-white px-3 py-2.5 text-sm text-slate-600 file:mr-4 file:rounded-full file:border-0 file:bg-slate-100 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-slate-700 hover:file:bg-slate-200'
            />
            {isUploading && <div className='mt-2 text-xs text-blue-600'>Uploading...</div>}
            {wfhForm.file && !isUploading && <div className='mt-1 text-xs text-emerald-600'>File uploaded successfully!</div>}
          </div>
        </div>

        <div className='col-span-12 sm:col-span-6'>
          <div className='flex items-center space-x-3 rounded-2xl border border-slate-200/70 bg-slate-50/80 px-4 py-3'>
            <input
              type='checkbox'
              name='equipment'
              checked={wfhForm.equipment}
              onChange={handleChange}
              className='h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary'
            />
            <label className='text-sm font-medium text-slate-700'>Equipment Required</label>
          </div>
        </div>
      </div>

      <div className='flex items-center justify-end border-t border-slate-200/70 pt-6'>
        <Button
          shadow='sm'
          className='rounded-full px-8 py-2.5 text-sm font-semibold shadow-md shadow-slate-900/10'
          onClick={handleSubmit}
          size='xs'
          disabled={isUploading}
          icon='check'
          iconPlacement='start'
        >
          Apply Work From Home
        </Button>
      </div>
    </div>
  )
}
