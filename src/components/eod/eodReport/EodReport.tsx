import { Dispatch, SetStateAction, useState } from 'react'
import { Calendar } from 'lucide-react'
import { Editor } from 'primereact/editor'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { Button } from '@src/components/ui/button'

interface eodType {
  isOpen: boolean
  setIsOpen: Dispatch<SetStateAction<boolean>>
}
// interface reportType {
//   project_title: string
//   spent_hours: string
//   notes:''

// }
export const EodReport = ({ setIsOpen }: eodType) => {
  const [report, setReport] = useState<string>('<h2 >Todays Activities:</h2>')
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  return (
    <>
      <dialog open className='space-y-6 rounded-lg border bg-gray-50 px-7 py-4 font-primary'>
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
            value={report}
            name='eod-report'
            onTextChange={(e) => setReport(e.htmlValue || '')}
            className='h-[400px] resize border-b'
            aria-label='End of Day Report Editor'
          />
        </div>
        <div className='flex justify-end gap-3'>
          <Button className='px-4 py-2 text-xs' shadow='sm' onClick={() => setIsOpen(false)} size='xs'>
            Close
          </Button>
          <Button className='px-3 py-1' shadow='sm' type='submit' size='xs'>
            SUBMIT EOD
          </Button>
        </div>
      </dialog>
    </>
  )
}
