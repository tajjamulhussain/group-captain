import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useTickets } from '@src/hooks/useTickets'
import { Comments } from '@src/components/ticketDetails/comments/Comments'
import { OldComments } from '@src/components/ticketDetails/oldComments/OldComments'
import { TicketInfo } from '@src/components/ticketDetails/ticketInfo/TicketInfo'

export const TicketDetails = () => {
  const {
    fetchAllCommentsRecord,
    commentHistory,
    // , handleUpdateTicketRecord
  } = useTickets()
  const { id } = useParams()

  console.log(console.log('commentHistory ????', commentHistory))

  useEffect(() => {
    fetchAllCommentsRecord(`tickets/comments/${id}`)
    // handleUpdateTicketRecord(`tickets/comment/${id}`)
  }, [])

  return (
    <div className='mx-auto p-6'>
      <h1 className='mb-8 text-center font-primary text-2xl font-bold'>Ticket Details</h1>
      <div className='flex flex-col-reverse gap-6 lg:flex-row'>
        <div className='w-full space-y-5 lg:w-2/3'>
          <OldComments id={id} />
          <Comments id={id} />
        </div>
        <div className='w-full lg:w-1/3'>
          <div className='sticky top-6'>
            <TicketInfo />
          </div>
        </div>
      </div>
    </div>
  )
}
