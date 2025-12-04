import { useEffect, useState } from 'react'
import { useEod } from '@src/hooks/useEod'
import { EodConfig } from '@src/components/eod/eodConfig/EodConfig'
import { EodWizard } from '@src/components/eod/eodWizard/EodWizard'
import { Button } from '@src/components/ui/button'
import { Modal } from '@src/components/ui/modal/Modal'
import { toast } from 'react-toastify'

const Page = () => {
  const [isConfigModalOpen, setIsConfigModalOpen] = useState(false)
  const { singleEod, fetchSingleEod, setEodForm } = useEod()
  const [fields] = useState([{ id: '1', value: '' }])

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

  const handleClose = () => {
    setIsConfigModalOpen(false)
  }

  const handleEodComplete = () => {
    // Success message is already shown by createEod in EodProvider
    // No need to show duplicate message
  }

  return (
    <div className='min-h-screen bg-slate-100'>
      <div className='mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-16 pt-10 sm:px-6 lg:px-8'>
        {/* Header Section */}
        <section className='overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-xl shadow-slate-900/20 sm:p-10'>
          <div className='flex items-center justify-between text-white'>
            <div className='space-y-3'>
              <p className='text-xs font-semibold uppercase tracking-[0.4em] text-slate-200/80'>
                Daily Report
              </p>
              <h1 className='text-3xl font-semibold sm:text-4xl'>End of Day Report</h1>
              <p className='max-w-2xl text-sm text-slate-100/80'>
                Share your daily accomplishments, tomorrow's plans, and any blockers you're facing.
              </p>
            </div>
            <Button
              className='uppercase'
              variant='flat'
              onClick={() => setIsConfigModalOpen(true)}
              icon='Settings'
            >
              EOD Configurations
            </Button>
          </div>
        </section>

        {/* EOD Wizard Section */}
        <section className='rounded-3xl border border-slate-200/70 bg-white/85 px-6 py-8 shadow-sm backdrop-blur sm:px-8'>
          <EodWizard onComplete={handleEodComplete} />
        </section>
      </div>

      <Modal isOpen={isConfigModalOpen} onClose={() => setIsConfigModalOpen(false)} title='EOD Configuration'>
        <EodConfig fields={fields} setFields={() => {}} onClose={handleClose} />
      </Modal>
    </div>
  )
}

export default Page
