import { useRef } from 'react'
import { Editor } from 'primereact/editor'
import { useEod } from '@src/hooks/useEod'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'

export const PlanTomorrow = () => {
  const { eodForm, setEodForm } = useEod()
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const formattedDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const handleFileClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click()
    }
  }
  console.log('eodForm', eodForm)

  return (
    <>
      <div className='space-y-6 border px-3 py-5 shadow-lg'>
        <div className='flex flex-col gap-4'>
          <h3 className='text-lg font-semibold'> Report of {formattedDate}</h3>
          <label htmlFor='project' className='font-semibold'>
            Plan for tomorrow
          </label>
          <div className='rounded-md border-2 px-3 py-5'>
            <Input
              id='project'
              type='text'
              name='plan_for_tomorrow'
              value={eodForm.plan_for_tomorrow}
              onChange={(e) => setEodForm({ ...eodForm, plan_for_tomorrow: e.target.value })}
              placeholder='Select Project'
              borderb
            />
          </div>
          <div className='flex'>
            <Button onClick={handleFileClick}>Add More</Button>
          </div>
          <input type='file' ref={fileInputRef} className='hidden' />
        </div>
        <div className='space-y-3'>
          <h3 className='text-lg font-semibold'>Notes</h3>
          <div className='h-[400px]'>
            <Editor
              value={eodForm?.notes}
              name='eod-report'
              onTextChange={(e) => setEodForm({ ...eodForm, notes: e.htmlValue || '' })}
              className='h-[83%] resize'
              aria-label='End of Day Report Editor'
            />
          </div>
        </div>
      </div>
    </>
  )
}
