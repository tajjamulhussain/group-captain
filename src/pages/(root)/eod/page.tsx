import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useEod } from '@src/hooks/useEod'
import { EodReport } from '@src/components/eod/eodReport/EodReport'
import { PlanTomorrow } from '@src/components/eod/eodReport/planTomorrow/PlanTomorrow'
import { Button } from '@src/components/ui/button'

const page = () => {
  const navigate = useNavigate()

  const { singleEod, fetchSingleEod, eodForm, setEodForm } = useEod()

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
  }, [singleEod, setEodForm])
  console.log('eodForm', eodForm)
  return (
    <>
      <div className='flex justify-end'>
        <Button className='uppercase' onClick={() => navigate('eod-config')}>
          EOD Configurations
        </Button>
      </div>
      <div className='mt-4 grid grid-cols-12 gap-5'>
        <div className='col-span-12 lg:col-span-6'>
          <PlanTomorrow />
        </div>
        <div className='col-span-12 lg:col-span-6'>
          <EodReport />
        </div>
      </div>
    </>
  )
}

export default page
