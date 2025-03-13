import { useState } from 'react'
import { Editor } from 'primereact/editor'
import { eodSections, planTomorrow } from '@src/components/eod/eodConfig/data'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'

interface EodType {
  id?: number
  from: string
  to: string
  cc: string
  bcc: string
  subject: string
  plan_for_tomorrow: string
  targets_title: string
  greetings: string
  signature: string
}
interface sectionsEodType {
  project_title: boolean
  target_title: boolean
  timing: boolean
  notes: boolean
  attachments: boolean
  comments: boolean
  activity: boolean
  spent_hours: boolean
  general_worklogs: boolean
  confirm_send_eod: boolean
  eod_for_individual_projects: boolean
}

export const EodConfig = () => {
  const [eodForm, setEodForm] = useState<EodType>({
    from: '',
    to: '',
    cc: '',
    bcc: '',
    subject: '',
    plan_for_tomorrow: '',
    targets_title: '',
    greetings: '',
    signature: '',
  })
  const [sections, setSections] = useState<sectionsEodType>({
    project_title: false,
    target_title: false,
    timing: false,
    notes: false,
    attachments: false,
    comments: false,
    activity: false,
    spent_hours: false,
    general_worklogs: false,
    confirm_send_eod: false,
    eod_for_individual_projects: false,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    if (name in sections) {
      setSections((prevState) => ({
        ...prevState,
        [name]: type === 'checkbox' ? checked : value,
      }))
    } else {
      setEodForm((prevState) => ({
        ...prevState,
        [name]: type === 'checkbox' ? checked : value,
      }))
    }
  }

  const handleEditorChange = (e: any, field: string) => {
    setEodForm((prevState) => ({
      ...prevState,
      [field]: e.textValue,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    console.log('Form Submitted:', eodForm)
  }
  console.log('eodForm', eodForm)
  console.log('sections', sections)
  return (
    <>
      <form onSubmit={handleSubmit} className='grid grid-cols-12 gap-5'>
        <div className='col-span-12 space-y-4 lg:col-span-6'>
          <Input
            id='project'
            name='project_title'
            type='text'
            label='Project'
            value={sections.project_title}
            placeholder='Project'
            required={true}
            onChange={handleChange}
          />
          <Input
            id='from'
            name='from'
            type='text'
            label='From'
            value={eodForm.from}
            placeholder='From'
            required={true}
            onChange={handleChange}
          />
          <Input
            id='to'
            name='to'
            type='text'
            label='To'
            value={eodForm.to}
            placeholder='To'
            required={true}
            onChange={handleChange}
          />
          <Input
            id='cc'
            name='cc'
            type='text'
            label='Cc'
            value={eodForm.cc}
            placeholder='Cc'
            required={true}
            onChange={handleChange}
          />
          <Input
            id='bcc'
            name='bcc'
            type='text'
            label='Bcc'
            value={eodForm.bcc}
            placeholder='Bcc'
            required={true}
            onChange={handleChange}
          />
          <Input
            id='subject'
            name='subject'
            type='text'
            label='Subject'
            value={eodForm.subject}
            placeholder='Subject'
            required={true}
            onChange={handleChange}
          />
          <div className='!mt-9 grid grid-cols-12 gap-4'>
            <div className='col-span-12 flex items-center'>
              <h3 className='font-primary text-lg font-semibold'>Select Section to add to EOD</h3>
            </div>
            {eodSections.map((check) => (
              <div key={check.id} className='col-span-4 flex items-center'>
                <input
                  type='checkbox'
                  onChange={handleChange}
                  checked={sections[check.name as keyof sectionsEodType] as boolean}
                  name={check.name}
                  id={check.name}
                />
                <label htmlFor={check.name} className={`ms-2 text-nowrap font-primary text-sm !font-semibold !text-black`}>
                  {check.label}
                </label>
              </div>
            ))}
          </div>
          <div className='!mt-9 grid grid-cols-12 gap-4'>
            <div className='col-span-12 flex items-center'>
              <h3 className='font-primary text-lg font-semibold'>Plan for Tomorrow</h3>
            </div>
            {planTomorrow.map((check) => (
              <div key={check.id} className='col-span-4 flex items-start'>
                <Input
                  type='checkbox'
                  onChange={handleChange}
                  checked={Boolean(eodForm[check.name as keyof EodType])}
                  name={check.name}
                  id={check.name}
                  label={check.label}
                />
              </div>
            ))}
          </div>
        </div>
        <div className='col-span-12 space-y-6 lg:col-span-6'>
          <div className='space-y-3 overflow-hidden'>
            <h3 className='font-bold'>Greetings*</h3>
            <div className='flex items-center'>
              <Editor
                value={eodForm.greetings}
                name='greetings'
                onTextChange={(e) => handleEditorChange(e, 'greetings')}
                className='h-[250px] w-full resize border-b'
              />
            </div>
          </div>
          <div className='space-y-3 overflow-hidden'>
            <h3 className='font-bold'>Signature*</h3>
            <div className='flex items-center'>
              <Editor
                value={eodForm.signature}
                name='signature'
                onTextChange={(e) => handleEditorChange(e, 'signature')}
                className='h-[300px] w-full resize border-b'
              />
            </div>
          </div>
          <div className='flex justify-center gap-2'>
            <Button className='px-6 py-2 text-sm' shadow='sm' size='xs'>
              Cancel
            </Button>
            <Button className='px-6 py-2 text-sm' shadow='sm' type='submit' size='xs'>
              Update
            </Button>
          </div>
        </div>
      </form>
    </>
  )
}
