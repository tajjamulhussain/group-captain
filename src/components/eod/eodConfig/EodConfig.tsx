import { useState } from 'react'
import { Editor } from 'primereact/editor'
import { eodType } from '@src/contexts/eodContext/eodContextType'
import { useEod } from '@src/hooks/useEod'
import { eodSections } from '@src/components/eod/eodConfig/data'
import { EodReport } from '@src/components/eod/eodReport/EodReport'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'

interface sectionsEodType {
  general_worklogs: boolean
  spent_hours: boolean
  notes: boolean
  project_title: boolean
  plan_for_tomorrow: boolean
}

export const EodConfig = () => {
  const { eodForm, setEodForm } = useEod()
  const [sections, setSections] = useState<sectionsEodType>({
    general_worklogs: false,
    spent_hours: false,
    notes: false,
    project_title: false,
    plan_for_tomorrow: false,
  })

  const [isOpen, setIsOpen] = useState(false)
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    if (name in sections) {
      setSections((prevState) => ({
        ...prevState,
        [name]: type === 'checkbox' ? checked : value,
      }))
    } else {
      setEodForm(
        (prevState) =>
          ({
            ...prevState,
            [name]: type === 'checkbox' ? checked : value,
          }) as eodType,
      )
    }
  }

  const handleEditorChange = (e: any, field: string) => {
    setEodForm(
      (prevState) =>
        ({
          ...prevState,
          [field]: e.htmlValue,
        }) as eodType,
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    setIsOpen(true)
  }
  console.log('eodForm', eodForm)
  return (
    <>
      <form onSubmit={handleSubmit} className={`grid grid-cols-12 gap-5 ${isOpen ? '' : 'blur-none'}`}>
        <div className='col-span-12 space-y-4 lg:col-span-6'>
          <Input
            id='from'
            name='from'
            type='email'
            label='From'
            value={eodForm?.from || ''}
            placeholder='From'
            required={true}
            onChange={handleChange}
          />
          <Input
            id='to'
            name='to'
            type='email'
            label='To'
            value={eodForm?.to || ''}
            placeholder='To'
            required={true}
            onChange={handleChange}
          />
          <Input
            id='cc'
            name='cc'
            type='email'
            label='Cc'
            value={eodForm?.cc || ''}
            placeholder='Cc'
            required={true}
            onChange={handleChange}
          />
          <Input
            id='bcc'
            name='bcc'
            type='email'
            label='Bcc'
            value={eodForm?.bcc || ''}
            placeholder='Bcc'
            onChange={handleChange}
          />
          <Input
            id='subject'
            name='subject'
            type='text'
            label='Subject'
            value={eodForm?.subject || ''}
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
        </div>
        <div className='col-span-12 space-y-6 lg:col-span-6'>
          <div className='space-y-3 overflow-hidden'>
            <h3 className='font-bold'>Greetings*</h3>
            <div className='flex items-center'>
              <Editor
                value={eodForm?.greetings}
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
                value={eodForm?.signature}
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
      {isOpen && <div className='absolute inset-0 bg-black bg-opacity-70'> </div>}
      {isOpen && <EodReport isOpen={isOpen} setIsOpen={setIsOpen} sections={sections} />}
    </>
  )
}
