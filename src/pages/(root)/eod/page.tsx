import { useNavigate } from 'react-router-dom'
import { EodReport } from '@src/components/eod/eodReport/EodReport'
import { PlanTomorrow } from '@src/components/eod/eodReport/planTomorrow/PlanTomorrow'
import { Button } from '@src/components/ui/button'

const page = () => {
  const navigate = useNavigate()
  return (
    <>
      <Button className='uppercase' onClick={() => navigate('eod-config')}>
        EOD Configurations
      </Button>
      <div className='mt-4 grid grid-cols-12 gap-5'>
        <div className='col-span-6'>
          <PlanTomorrow />
        </div>
        <div className='col-span-6'>
          <EodReport />
        </div>
      </div>
    </>
  )
}

export default page
