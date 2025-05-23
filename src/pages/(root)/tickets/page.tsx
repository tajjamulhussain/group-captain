import { useNavigate } from 'react-router-dom'
import TicketsTable from '@src/components/ticketsTable/TicketsTable'
import { Button } from '@src/components/ui/button'

const Page = () => {
  const navigate = useNavigate()
  return (
    <div>
      <div className='flex justify-end'>
        <Button onClick={() => navigate('createtickets')}>Create Ticket Request </Button>
      </div>
      <div>
        <h3 className='mb-4 text-center font-primary text-xl font-bold'> Tickets History </h3>
        <TicketsTable />
      </div>
    </div>
  )
}

export default Page
