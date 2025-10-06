import { useEffect } from 'react'
import { Editor } from 'primereact/editor'
import 'react-datepicker/dist/react-datepicker.css'
import { eodType } from '@src/contexts/eodContext/eodContextType'
import { useEod } from '@src/hooks/useEod'
import { Button } from '@src/components/ui/button'

interface Field {
  id: string
  value: string
}
interface handleReportType {
  fields: Field[]
  handleReportSave: () => void
}

export const EodReport: React.FC<handleReportType> = ({ handleReportSave, fields }) => {
  const { eodForm, setEodForm, singleEod, createEod } = useEod()
  let general_worklogs = '<h2><strong>General Worklogs :</strong></h2><p><br></p> '
  let spent_hours = '<h2><strong>Spent Hours :</strong></h2> '

  let project_title = '<h2><strong>Today Activities :</strong></h2><p><br></p>'

  const date = new Date()
  const day = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(date)
  const month = new Intl.DateTimeFormat('en-US', { month: 'long' }).format(date)
  const formattedDate = `${date.getDate()}-${month}-${date.getFullYear()}`

  useEffect(() => {
    const savedData = localStorage.getItem('planTomorrowData')
    const sectionsContent = [
      singleEod?.project_title ? project_title : '',
      singleEod?.general_worklogs ? general_worklogs : '',
      singleEod?.spent_hours ? spent_hours : '',
    ]
    if (!savedData) {
      setEodForm(
        (prev) =>
          ({
            ...prev,
            report: sectionsContent.join('') + '<br />',
          }) as eodType,
      )
    }
  }, [singleEod])

  const handleReport = async () => {
    // Create the complete email data including subject
    const emailData = {
      to: eodForm.to,
      from: eodForm.from,
      cc: eodForm.cc,
      bcc: eodForm.bcc,
      subject: `Daily EOD Report |  ${day} ${formattedDate} | Abendsoft`,
      report: eodForm.report,
      greetings: eodForm.greetings,
      signature: eodForm.signature,
      ...(eodForm.plan_for_tomorrow ?
        { plan_for_tomorrow: eodForm.plan_for_tomorrow }
      : { plan_for_tomorrow: fields.map((field) => field.value) }),
    }

    await createEod(`eod-config/send-email`, emailData)
  }

  return (
    <>
      <div className='w-full space-y-6 rounded-lg border px-7 py-4 font-primary shadow-lg'>
        <h1 className='font-primary text-medium font-semibold'>End of Day Report</h1>

        <div className='h-[540px]'>
          <Editor
            value={eodForm?.report || ''}
            name='report'
            onTextChange={(e) => setEodForm({ ...eodForm, report: e.htmlValue || '' } as eodType)}
            className='h-[89%] resize'
            aria-label='End of Day Report Editor'
          />
        </div>
        <div className='flex justify-end gap-3'>
          <Button className='' onClick={handleReportSave}>
            Save EOD
          </Button>
          <Button className='' onClick={handleReport}>
            Send EOD
          </Button>
        </div>
      </div>
    </>
  )
}
