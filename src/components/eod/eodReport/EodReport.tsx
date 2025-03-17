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
      <div className='overflow-hidden'>
        <Editor
          value={eodForm?.general_worklogs}
          name='eod-report'
          onTextChange={(e) => setEodForm({ ...eodForm, general_worklogs: e.htmlValue || '' } as eodType)}
          className='h-[400px] resize border-b'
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
// let general_worklogs = '<h2> General worklogs : </h2> </br>'
// let spent_hours = '<h2> Spent Hours : </h2> </br>'
// let notes = '<h2> Notes : </h2> </br>'
// let project_title = '<h2> Project Title : </h2> </br>'
// let plan_for_tomorrow = '<h2>Plan for Tomorrow :</h2>'

// useEffect(() => {
//   const sectionsContent = [
//     sections.general_worklogs ? general_worklogs : '',
//     sections.spent_hours ? spent_hours : '',
//     sections.notes ? notes : '',
//     sections.project_title ? project_title : '',
//     sections.plan_for_tomorrow ? plan_for_tomorrow : '',
//   ]
//   setEodForm(
//     (prev) =>
//       ({
//         ...prev,
//         general_worklogs: sectionsContent.join('<br />'),
//       }) as eodType,
//   )
// }, [sections])

// interface eodTypee {
//   isOpen: boolean
//   setIsOpen: Dispatch<SetStateAction<boolean>>
//   sections: {
//     general_worklogs: boolean
//     spent_hours: boolean
//     notes: boolean
//     project_title: boolean
//     plan_for_tomorrow: boolean
//   }
// }
