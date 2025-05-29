import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { v4 as uuidv4 } from 'uuid'
import { useEod } from '@src/hooks/useEod'
import { EodConfig } from '@src/components/eod/eodConfig/EodConfig'
import { EodReport } from '@src/components/eod/eodReport/EodReport'
import { PlanTomorrow } from '@src/components/eod/eodReport/planTomorrow/PlanTomorrow'
import { Button } from '@src/components/ui/button'
import { Modal } from '@src/components/ui/modal/Modal'

// Import your config component

const Page = () => {
  const [isConfigModalOpen, setIsConfigModalOpen] = useState(false)
  const { singleEod, fetchSingleEod, setEodForm, eodForm } = useEod()
  const [fields, setFields] = useState([{ id: uuidv4(), value: '' }])

  useEffect(() => {
    fetchSingleEod(`eod-config/my-config`)
  }, [])

  useEffect(() => {
    if (singleEod) {
      setEodForm((prev) => ({
        ...prev,
        bcc: singleEod.bcc,
        cc: singleEod.cc,
        from: singleEod.from,
        to: singleEod.to,
        subject: singleEod.subject,
        project_title: singleEod.project_title,
        general_worklogs: singleEod.general_worklogs,
        spent_hours: singleEod.spent_hours,
        greetings: singleEod.greetings,
        signature: singleEod.signature,
      }))
    }
    console.log('calling')
  }, [singleEod, setEodForm])

  useEffect(() => {
    const savedData = localStorage.getItem('planTomorrowData')
    if (savedData) {
      const parsed = JSON.parse(savedData)
      if (parsed.fields) setFields(parsed.fields)
      if (parsed.notes) setEodForm((prev) => ({ ...prev, notes: parsed.notes }))
      if (parsed.report) setEodForm((prev) => ({ ...prev, report: parsed.report }))
    }
  }, [setEodForm, singleEod])

  const handleReportSave = () => {
    const dataToSave = {
      fields,
      notes: eodForm?.notes || '',
      report: eodForm?.report || '',
    }
    localStorage.setItem('planTomorrowData', JSON.stringify(dataToSave))
    toast.success('Saved successfully!')
  }
  const handleClose = () => {
    setIsConfigModalOpen(false)
  }
  console.log('eodForm', eodForm)
  return (
    <>
      <div className='flex justify-end'>
        <Button className='uppercase' onClick={() => setIsConfigModalOpen(true)}>
          EOD Configurations
        </Button>
      </div>

      <div className='mt-4 grid grid-cols-12 gap-5'>
        <div className='col-span-12 lg:col-span-6'>
          <PlanTomorrow fields={fields} setFields={setFields} />
        </div>
        <div className='col-span-12 lg:col-span-6'>
          <EodReport fields={fields} handleReportSave={handleReportSave} />
        </div>
      </div>

      <Modal isOpen={isConfigModalOpen} onClose={() => setIsConfigModalOpen(false)} title='EOD Configuration'>
        <EodConfig fields={fields} setFields={setFields} onClose={handleClose} />
      </Modal>
    </>
  )
}

export default Page
