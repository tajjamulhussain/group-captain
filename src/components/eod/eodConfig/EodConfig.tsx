import { Dispatch, SetStateAction, useEffect } from 'react'
import { Editor } from 'primereact/editor'
import { eodType } from '@src/contexts/eodContext/eodContextType'
import { generateInitialData } from '@src/contexts/eodContext/initialData'
import { useAuth } from '@src/hooks'
// import { initialData } from '@src/contexts/eodContext/initialData'
import { useEod } from '@src/hooks/useEod'
import { eodSections } from '@src/components/eod/eodConfig/data'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'

interface Field {
  id: string
  value: string
}

interface EodConfigProps {
  fields?: Field[]
  setFields?: Dispatch<SetStateAction<Field[]>>
  onClose?: () => void
}

export const EodConfig = ({ onClose, setFields }: EodConfigProps) => {
  const { user } = useAuth()
  const { eodForm, setEodForm, singleEod, fetchSingleEod, handleUpdateEod, createEod } = useEod()

  useEffect(() => {
    fetchSingleEod('eod-config/my-config')
  }, [])

  useEffect(() => {
    if (singleEod) {
      setEodForm({
        bcc: singleEod.bcc,
        from: singleEod.from,
        to: singleEod.to,
        cc: singleEod.cc,
        // subject: singleEod.subject,
        general_worklogs: singleEod.general_worklogs,
        spent_hours: singleEod.spent_hours,
        // notes: singleEod.notes,
        project_title: singleEod.project_title,
        // plan_for_tomorrow: singleEod.plan_for_tomorrow,
        greetings: singleEod.greetings,
        signature: singleEod.signature,
      })
    } else {
      setEodForm(generateInitialData(user?.firstName, user?.lastName, user?.designation, user?.email))
    }
  }, [singleEod, setEodForm])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setEodForm(
      (prevState) =>
        ({
          ...prevState,
          [name]: type === 'checkbox' ? checked : value,
        }) as eodType,
    )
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
  const mytask = () => {
    const savedData = localStorage.getItem('planTomorrowData')
    if (savedData) {
      const parsed = JSON.parse(savedData)
      if (parsed.fields) setFields && setFields(parsed.fields)
      if (parsed.report) setEodForm((prev) => ({ ...prev, report: parsed.report }))
      if (parsed.notes) setEodForm((prev) => ({ ...prev, notes: parsed.notes }))
    }
  }
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      if (singleEod?.id) {
        await handleUpdateEod('eod-config/update', eodForm)
      } else {
        await createEod('eod-config', eodForm)
      }
      await fetchSingleEod('eod-config/my-config')
      console.log('first')
      await mytask()

      onClose?.()
    } catch (error) {
      console.error('Error during form submission:', error)
    }
  }

  const handleBackClick = async () => {
    mytask()
    onClose?.()
  }

  return (
    <>
      <form onSubmit={handleSubmit} className={`grid grid-cols-12 gap-5`}>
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
            disable={true}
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
          <Input id='cc' name='cc' type='email' label='Cc' value={eodForm?.cc || ''} placeholder='Cc' onChange={handleChange} />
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
            value={generateInitialData().subject || ''}
            placeholder='Subject'
            required={true}
            onChange={handleChange}
          />
          <div className='!mt-9 grid grid-cols-12 gap-4'>
            <div className='col-span-12 flex items-center'>
              <h3 className='font-primary text-lg font-semibold'>Select Section to add to EOD</h3>
            </div>

            {eodSections.map((check) => (
              <div key={check.id} className='col-span-12 flex items-center text-foreground sm:col-span-4'>
                <input
                  type='checkbox'
                  onChange={handleChange}
                  checked={eodForm?.[check?.name as keyof eodType] as boolean}
                  name={check.name}
                  id={check.name}
                />
                <label htmlFor={check.name} className={`ms-2 text-nowrap font-primary text-sm !font-semibold`}>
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
            <Button className='px-6 py-2 text-sm' shadow='sm' onClick={handleBackClick} size='xs'>
              Back
            </Button>
            <Button className='px-6 py-2 text-sm' shadow='sm' type='submit' size='xs'>
              {singleEod?.id && singleEod?.id ? 'Update' : 'Create'}
            </Button>
          </div>
        </div>
      </form>
    </>
  )
}
