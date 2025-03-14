import { Dispatch, SetStateAction, useEffect, useState } from 'react'
import { Calendar } from 'lucide-react'
import { Editor } from 'primereact/editor'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { eodType } from '@src/contexts/eodContext/eodContextType'
import { useEod } from '@src/hooks/useEod'
import { Button } from '@src/components/ui/button'

interface eodTypee {
  isOpen: boolean
  setIsOpen: Dispatch<SetStateAction<boolean>>
  sections: {
    general_worklogs: boolean
    spent_hours: boolean
    notes: boolean
    project_title: boolean
    plan_for_tomorrow: boolean
  }
}

export const EodReport = ({ setIsOpen, sections }: eodTypee) => {
  const { eodForm, setEodForm, createEod } = useEod()

  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  let general_worklogs = '<h2> General worklogs : </h2> </br>'
  let spent_hours = '<h2> Spent Hours : </h2> </br>'
  let notes = '<h2> Notes : </h2> </br>'
  let project_title = '<h2> Project Title : </h2> </br>'
  let plan_for_tomorrow = '<h2>Plan for Tomorrow :</h2>'

  useEffect(() => {
    const sectionsContent = [
      sections.general_worklogs ? general_worklogs : '',
      sections.spent_hours ? spent_hours : '',
      sections.notes ? notes : '',
      sections.project_title ? project_title : '',
      sections.plan_for_tomorrow ? plan_for_tomorrow : '',
    ]
    setEodForm(
      (prev) =>
        ({
          ...prev,
          general_worklogs: sectionsContent.join('<br />'),
        }) as eodType,
    )
  }, [sections])

  const handleSubmit = (e: any) => {
    e.preventDefault()
    createEod('eod-config', eodForm)
  }
  return (
    <>
      <dialog
        open
        className='w-full space-y-6 rounded-lg border px-7 py-4 font-primary shadow-md backdrop:bg-stone-900/90 sm:max-w-lg md:max-w-xl lg:max-w-2xl'
      >
        <h1 className='text-center font-primary text-medium font-semibold'>End of Day Report</h1>
        <div className='flex items-center space-x-2'>
          <label htmlFor='date-picker' className='font-semibold'>
            Select Date:
          </label>
          <div className='relative'>
            <DatePicker
              id='date-picker'
              selected={selectedDate}
              onChange={(date) => setSelectedDate(date)}
              dateFormat='yyyy/MM/dd'
              className='w-[200px] rounded-md border px-3 py-2'
              placeholderText='Select a date'
            />
            <Calendar className='pointer-events-none absolute right-2 top-2 h-5 w-5' />
          </div>
        </div>
        <div className='overflow-hidden'>
          <Editor
            value={eodForm?.general_worklogs}
            name='eod-report'
            onTextChange={(e) => setEodForm({ ...eodForm, general_worklogs: e.htmlValue || '' } as eodType)}
            className='h-[400px] resize border-b'
            aria-label='End of Day Report Editor'
          />
        </div>
        <div className='flex justify-end gap-3'>
          <Button className='px-4 py-2' shadow='sm' onClick={() => setIsOpen(false)} size='xs'>
            Close
          </Button>
          <Button className='px-3 py-1' shadow='sm' onClick={handleSubmit} size='xs'>
            SUBMIT EOD
          </Button>
        </div>
      </dialog>
    </>
  )
}
