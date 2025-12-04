import { useState, useEffect } from 'react'
import { useEod } from '@src/hooks/useEod'
import { Button } from '@src/components/ui/button'
import { Modal } from '@src/components/ui/modal/Modal'
import { NestedBulletPoints, BulletPoint } from './NestedBulletPoints'
import { toast } from 'react-toastify'

interface EodWizardProps {
  onComplete?: () => void
}

export const EodWizard: React.FC<EodWizardProps> = ({ onComplete }) => {
  const { eodForm, setEodForm, singleEod, createEod } = useEod()
  const [currentStep, setCurrentStep] = useState(1)
  const [whatDidYouDoToday, setWhatDidYouDoToday] = useState<BulletPoint[]>([
    { id: '1', value: '', children: [] },
  ])
  const [planForTomorrow, setPlanForTomorrow] = useState<BulletPoint[]>([
    { id: '1', value: '', children: [] },
  ])
  const [blockers, setBlockers] = useState<BulletPoint[]>([{ id: '1', value: '', children: [] }])
  const [isSending, setIsSending] = useState(false)
  const [showPreview, setShowPreview] = useState(false)

  useEffect(() => {
    // Load saved data from localStorage if exists
    const savedData = localStorage.getItem('eodWizardData')
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData)
        if (parsed.whatDidYouDoToday) setWhatDidYouDoToday(parsed.whatDidYouDoToday)
        if (parsed.planForTomorrow) setPlanForTomorrow(parsed.planForTomorrow)
        if (parsed.blockers) setBlockers(parsed.blockers)
        if (parsed.currentStep) setCurrentStep(parsed.currentStep)
      } catch (error) {
        console.error('Error loading saved EOD data:', error)
      }
    }
  }, [])

  // Save to localStorage on change
  useEffect(() => {
    const dataToSave = {
      whatDidYouDoToday,
      planForTomorrow,
      blockers,
      currentStep,
    }
    localStorage.setItem('eodWizardData', JSON.stringify(dataToSave))
  }, [whatDidYouDoToday, planForTomorrow, blockers, currentStep])

  const formatBulletPointsToHTML = (points: BulletPoint[]): string => {
    if (!points || points.length === 0) return ''
    
    const formatPoint = (point: BulletPoint, isChild: boolean = false): string => {
      if (!point.value.trim()) return ''
      
      let html = ''
      if (isChild) {
        html = `<li style="margin-left: 20px; margin-top: 6px; margin-bottom: 4px; line-height: 1.6;">${point.value}</li>`
      } else {
        html = `<li style="margin-top: 8px; margin-bottom: 6px; line-height: 1.6;">${point.value}`
        if (point.children && point.children.length > 0) {
          html += '<ul style="margin-left: 20px; margin-top: 8px; margin-bottom: 4px; padding-left: 20px;">'
          point.children.forEach((child) => {
            html += formatPoint(child, true)
          })
          html += '</ul>'
        }
        html += '</li>'
      }
      
      return html
    }
    
    return `<ul style="list-style-type: disc; padding-left: 20px; margin-top: 8px; margin-bottom: 12px;">${points.map((point) => formatPoint(point)).join('')}</ul>`
  }

  const formatBulletPointsToArray = (points: BulletPoint[]): string[] => {
    const result: string[] = []
    
    const extractPoints = (points: BulletPoint[], prefix: string = '') => {
      points.forEach((point) => {
        if (point.value.trim()) {
          result.push(`${prefix}${point.value}`)
          if (point.children && point.children.length > 0) {
            extractPoints(point.children, '  - ')
          }
        }
      })
    }
    
    extractPoints(points)
    return result
  }

  const generateEmailPreview = () => {
    const date = new Date()
    const day = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(date)
    const month = new Intl.DateTimeFormat('en-US', { month: 'long' }).format(date)
    const formattedDate = `${date.getDate()}-${month}-${date.getFullYear()}`

    const todaySection = formatBulletPointsToHTML(whatDidYouDoToday)
    const tomorrowSection = formatBulletPointsToHTML(planForTomorrow)
    const blockersSection = formatBulletPointsToHTML(blockers)
    const tomorrowArray = formatBulletPointsToArray(planForTomorrow)

    // Preview shows all sections in correct order: Today -> Tomorrow -> Blockers
    const reportHTML = `
      <h2><strong>What I did today:</strong></h2>
      ${todaySection}
      <br>
      <h2><strong>Plan for Tomorrow:</strong></h2>
      ${tomorrowSection}
      <br>
      ${blockers.filter((b) => b.value.trim()).length > 0 ? `
      <h2><strong>Blockers:</strong></h2>
      ${blockersSection}
      <br>
      ` : ''}
    `

    return {
      subject: `Daily EOD Report | ${day} ${formattedDate} | Abendsoft`,
      to: eodForm?.to || '',
      cc: eodForm?.cc || '',
      bcc: eodForm?.bcc || '',
      from: eodForm?.from || '',
      greetings: eodForm?.greetings || '',
      report: reportHTML,
      planForTomorrow: tomorrowArray,
      signature: eodForm?.signature || '',
    }
  }

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSendEod = async () => {
    if (!eodForm?.to || !eodForm?.from) {
      toast.error('Please configure EOD settings first')
      return
    }

    setIsSending(true)

    try {
      const date = new Date()
      const day = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(date)
      const month = new Intl.DateTimeFormat('en-US', { month: 'long' }).format(date)
      const formattedDate = `${date.getDate()}-${month}-${date.getFullYear()}`

      // Format the report with all sections in correct order: Today -> Tomorrow -> Blockers
      // We put everything in report HTML, and send empty plan_for_tomorrow to avoid duplicate
      const todaySection = formatBulletPointsToHTML(whatDidYouDoToday)
      const tomorrowSection = formatBulletPointsToHTML(planForTomorrow)
      const blockersSection = formatBulletPointsToHTML(blockers)

      const reportHTML = `
        <h2><strong>What I did today:</strong></h2>
        ${todaySection}
        <br>
        <h2><strong>Plan for Tomorrow:</strong></h2>
        ${tomorrowSection}
        <br>
        ${blockers.filter((b) => b.value.trim()).length > 0 ? `
        <h2><strong>Blockers:</strong></h2>
        ${blockersSection}
        <br>
        ` : ''}
      `

      const emailData = {
        to: eodForm.to,
        from: eodForm.from,
        cc: eodForm.cc || '',
        bcc: eodForm.bcc || '',
        subject: `Daily EOD Report | ${day} ${formattedDate} | Abendsoft`,
        report: reportHTML,
        greetings: eodForm.greetings || '',
        signature: eodForm.signature || '',
        plan_for_tomorrow: [], // Empty array since Plan for Tomorrow is already in report HTML
        notes: '', // Empty notes since we're using the structured format
      }

      await createEod(`eod-config/send-email`, emailData)

      // Clear saved data after successful send
      localStorage.removeItem('eodWizardData')
      
      // Reset form
      setWhatDidYouDoToday([{ id: '1', value: '', children: [] }])
      setPlanForTomorrow([{ id: '1', value: '', children: [] }])
      setBlockers([{ id: '1', value: '', children: [] }])
      setCurrentStep(1)

      if (onComplete) {
        onComplete()
      }
    } catch (error) {
      console.error('Error sending EOD:', error)
    } finally {
      setIsSending(false)
    }
  }

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return whatDidYouDoToday.some((point) => point.value.trim() !== '')
      case 2:
        return planForTomorrow.some((point) => point.value.trim() !== '')
      case 3:
        return true // Blockers are optional
      default:
        return false
    }
  }

  return (
    <div className='mx-auto max-w-4xl'>
      {/* Progress Steps */}
      <div className='mb-8 flex items-center justify-center gap-4'>
        {[1, 2, 3].map((step) => (
          <div key={step} className='flex items-center gap-2'>
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full border-2 font-semibold transition-all ${
                currentStep >= step
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-300 bg-white text-slate-400'
              }`}
            >
              {step}
            </div>
            {step < 3 && (
              <div
                className={`h-1 w-16 transition-all ${
                  currentStep > step ? 'bg-slate-900' : 'bg-slate-200'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className='rounded-3xl border border-slate-200/70 bg-white/85 px-6 py-8 shadow-sm backdrop-blur sm:px-8'>
        {currentStep === 1 && (
          <div className='space-y-6'>
            <div className='text-center'>
              <h2 className='text-2xl font-semibold text-slate-900'>
                Hope aj apka din acha raha! 🙌
              </h2>
              <p className='mt-2 text-slate-600'>Let's start with what you accomplished today</p>
            </div>
            <div>
              <h3 className='mb-4 text-lg font-semibold text-slate-800'>
                What did you do today?
              </h3>
              <NestedBulletPoints
                bulletPoints={whatDidYouDoToday}
                onChange={setWhatDidYouDoToday}
                placeholder='Enter what you did today...'
              />
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className='space-y-6'>
            <div className='text-center'>
              <h2 className='text-2xl font-semibold text-slate-900'>Plan for Tomorrow</h2>
              <p className='mt-2 text-slate-600'>What are your plans for tomorrow?</p>
            </div>
            <div>
              <h3 className='mb-4 text-lg font-semibold text-slate-800'>
                What's your plan for tomorrow?
              </h3>
              <NestedBulletPoints
                bulletPoints={planForTomorrow}
                onChange={setPlanForTomorrow}
                placeholder='Enter your plan for tomorrow...'
              />
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className='space-y-6'>
            <div className='text-center'>
              <h2 className='text-2xl font-semibold text-slate-900'>Blockers</h2>
              <p className='mt-2 text-slate-600'>Any challenges or blockers you're facing?</p>
            </div>
            <div>
              <h3 className='mb-4 text-lg font-semibold text-slate-800'>
                Are you facing any blockers?
              </h3>
              <NestedBulletPoints
                bulletPoints={blockers}
                onChange={setBlockers}
                placeholder='Enter any blockers (optional)...'
              />
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className='mt-8 flex justify-between'>
          <Button
            variant='flat'
            onClick={handlePrevious}
            disabled={currentStep === 1}
            icon='ChevronLeft'
          >
            Previous
          </Button>

          {currentStep < 3 ? (
            <Button
              variant='solid'
              onClick={handleNext}
              disabled={!canProceed()}
              icon='ChevronRight'
              iconPlacement='end'
            >
              Next
            </Button>
          ) : (
            <div className='flex gap-3'>
              <Button
                variant='flat'
                onClick={() => setShowPreview(true)}
                disabled={!canProceed()}
                icon='Eye'
              >
                Preview
              </Button>
              <Button
                variant='solid'
                onClick={handleSendEod}
                disabled={!canProceed() || isSending}
                isLoading={isSending}
              >
                {isSending ? 'Sending...' : 'Send EOD'}
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Preview Modal */}
      <Modal isOpen={showPreview} onClose={() => setShowPreview(false)} title='Email Preview'>
        <EmailPreview preview={generateEmailPreview()} onSend={handleSendEod} onClose={() => setShowPreview(false)} />
      </Modal>
    </div>
  )
}

// Email Preview Component
interface EmailPreviewProps {
  preview: {
    subject: string
    to: string
    cc: string
    bcc: string
    from: string
    greetings: string
    report: string
    planForTomorrow: string[]
    signature: string
  }
  onSend: () => void
  onClose: () => void
}

const EmailPreview: React.FC<EmailPreviewProps> = ({ preview, onSend, onClose }) => {
  return (
    <div className='space-y-6'>
      {/* Email Headers */}
      <div className='space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-4'>
        <div className='flex items-center gap-2'>
          <span className='font-semibold text-slate-700'>From:</span>
          <span className='text-slate-600'>{preview.from || 'Not configured'}</span>
        </div>
        <div className='flex items-center gap-2'>
          <span className='font-semibold text-slate-700'>To:</span>
          <span className='text-slate-600'>{preview.to || 'Not configured'}</span>
        </div>
        {preview.cc && (
          <div className='flex items-center gap-2'>
            <span className='font-semibold text-slate-700'>CC:</span>
            <span className='text-slate-600'>{preview.cc}</span>
          </div>
        )}
        {preview.bcc && (
          <div className='flex items-center gap-2'>
            <span className='font-semibold text-slate-700'>BCC:</span>
            <span className='text-slate-600'>{preview.bcc}</span>
          </div>
        )}
        <div className='flex items-center gap-2'>
          <span className='font-semibold text-slate-700'>Subject:</span>
          <span className='text-slate-600'>{preview.subject}</span>
        </div>
      </div>

      {/* Email Body Preview */}
      <div className='rounded-lg border border-slate-200 bg-white p-6'>
        <div
          className='prose prose-sm max-w-none'
          style={{
            fontFamily: 'Arial, sans-serif',
            color: '#333',
            backgroundColor: '#f9f9f9',
            padding: '20px',
            lineHeight: '1.6',
          }}
          dangerouslySetInnerHTML={{
            __html: `
              <div style="margin-bottom: 16px;">${preview.greetings || ''}</div>
              ${preview.report}
              <div style="margin-top: 24px;">${preview.signature || ''}</div>
            `,
          }}
        />
      </div>

      {/* Action Buttons */}
      <div className='flex justify-end gap-3'>
        <Button variant='flat' onClick={onClose}>
          Close
        </Button>
        <Button variant='solid' onClick={() => {
          onClose()
          onSend()
        }}>
          Send EOD
        </Button>
      </div>
    </div>
  )
}

