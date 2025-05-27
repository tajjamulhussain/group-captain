import { useAuth } from '@src/hooks'
import { TicketDetails } from '@src/components/ticketDetails/TicketDetails'

const page = () => {
  const { user } = useAuth()
  console.log('user', user)
  return (
    <>
      {(user?.roles[0].name === 'admin' || user?.roles[0].name === 'hr') && (
        <div>
          <TicketDetails />
        </div>
      )}
    </>
  )
}

export default page
