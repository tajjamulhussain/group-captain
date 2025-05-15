import { useEffect, useState } from 'react'
import { useEod } from '@src/hooks/useEod'
import { EodConfig } from '@src/components/eod/eodConfig/EodConfig'
import { EodReport } from '@src/components/eod/eodReport/EodReport'
import { PlanTomorrow } from '@src/components/eod/eodReport/planTomorrow/PlanTomorrow'
import { Button } from '@src/components/ui/button'
import { Modal } from '@src/components/ui/modal/Modal'

// Import your config component

const Page = () => {
  const [isConfigModalOpen, setIsConfigModalOpen] = useState(false)
  const { singleEod, fetchSingleEod, setEodForm } = useEod()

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

  return (
    <>
      <div className='flex justify-end'>
        <Button className='uppercase' onClick={() => setIsConfigModalOpen(true)}>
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

      <Modal isOpen={isConfigModalOpen} onClose={() => setIsConfigModalOpen(false)} title='EOD Configuration'>
        <EodConfig onClose={() => setIsConfigModalOpen(false)} />
      </Modal>
    </>
  )
}

export default Page
