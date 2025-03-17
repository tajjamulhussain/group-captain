import { Editor } from 'primereact/editor'
import 'react-datepicker/dist/react-datepicker.css'
import { eodType } from '@src/contexts/eodContext/eodContextType'
import { useEod } from '@src/hooks/useEod'

// import { Button } from '@src/components/ui/button'

export const EodReport = () => {
  const { eodForm, setEodForm } = useEod()

  // const handleSubmit = (e: any) => {
  //   e.preventDefault()
  //   createEod('eod-config', eodForm)
  // }
  return (
    <div className='w-full space-y-6 rounded-lg border px-7 py-4 font-primary shadow-lg backdrop:bg-stone-900/90'>
      <h1 className='font-primary text-medium font-semibold'>End of Day Report</h1>
      <div className='flex items-center space-x-2'>
        <label htmlFor='date-picker' className='font-semibold'>
          Select Date:
        </label>
      </div>
      <div className='h-full overflow-hidden'>
        <Editor
          value={eodForm?.general_worklogs}
          name='eod-report'
          onTextChange={(e) => setEodForm({ ...eodForm, general_worklogs: e.htmlValue || '' } as eodType)}
          className='h-[500px] resize border-b'
          aria-label='End of Day Report Editor'
        />
      </div>
      {/* <div className='flex justify-end gap-3'>
        <Button className='px-3 py-1' shadow='sm' onClick={handleSubmit} size='xs'>
          SUBMIT EOD
        </Button>
      </div> */}
    </div>
  )
}
