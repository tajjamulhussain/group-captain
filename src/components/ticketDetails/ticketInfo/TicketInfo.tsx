import { useState } from 'react'
import { Check, X } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { useAuth, useTheme } from '@src/hooks'
import { useTickets } from '@src/hooks/useTickets'
import { formatTimeFromTimestamp } from '@src/components/functions/functions'
import { adminStatusOptions, userStatusOption } from '@src/components/ticketDetails/ticketInfo/data'

export const TicketInfo = () => {
  const { commentHistory, handleUpdateTicketRecord, fetchAllCommentsRecord } = useTickets()
  const { user } = useAuth()
  const { theme } = useTheme()
  const [isEditingStatus, setIsEditingStatus] = useState(false)
  const [selectedStatus, setSelectedStatus] = useState(commentHistory?.ticket.status)
  const [isUpdating, setIsUpdating] = useState(false)

  const { id } = useParams()

  const correctStatusOption =
    user?.roles[0].name === 'admin' || user?.roles[0].name === 'hr' ? adminStatusOptions : userStatusOption

  const handleStatusChange = async () => {
    if (!commentHistory?.ticket.id) return

    setIsUpdating(true)
    try {
      await handleUpdateTicketRecord(`tickets/${id}/resolve`, { status: selectedStatus })
    } catch (error) {
      console.error('Failed to update status:', error)
      // Reset to original status if update fails
      setSelectedStatus(commentHistory.ticket.status)
    } finally {
      fetchAllCommentsRecord(`tickets/comments/${id}`)
      setIsUpdating(false)
      setIsEditingStatus(false)
    }
  }

  return (
    <div className='mb-8 rounded-lg border p-6 shadow-md'>
      <h2 className='mb-4 font-primary text-xl font-semibold'>Ticket Information</h2>

      <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
        <div className=''>
          <h3 className='text-sm font-medium'>Title</h3>
          <p className='mt-1 max-w-full break-words text-lg font-medium'>
            {commentHistory?.ticket?.title || 'No title available'}
          </p>
        </div>

        <div>
          <h3 className='text-sm font-medium'>Department</h3>
          <p className='mt-1 text-lg font-medium'>{commentHistory?.ticket?.department || 'No department specified'}</p>
        </div>

        <div>
          <h3 className='text-sm font-medium'>Applied By</h3>
          <p className='mt-1 text-lg font-medium capitalize'>
            {commentHistory?.ticket?.user?.first_name + ' ' + commentHistory?.ticket?.user?.last_name || 'Unknown user'}
          </p>
        </div>

        <div>
          <h3 className='text-sm font-medium'>Date Created</h3>
          <p className='mt-1 text-lg font-medium'>
            {commentHistory?.ticket.created_at ?
              new Date(commentHistory?.ticket?.created_at).toLocaleDateString()
            : 'No date available'}
          </p>
        </div>

        <div>
          <h3 className='font-sm text-sm'>Status</h3>
          {isEditingStatus ?
            <div className='mt-1 flex items-center gap-2'>
              <select
                value={selectedStatus || commentHistory?.ticket.status}
                onChange={(e) => {
                  setSelectedStatus(e.target.value), commentHistory?.ticket.status
                }}
                className='text-foreground-varient rounded-md border border-divider bg-content1 px-2 py-1.5 pl-4 !capitalize text-foreground outline-none sm:text-sm sm:leading-6'
                disabled={isUpdating}
              >
                {correctStatusOption.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option?.label}
                  </option>
                ))}
              </select>
              <div className='flex gap-2'>
                <span
                  onClick={handleStatusChange}
                  // disabled={isUpdating}
                  className='rounded py-1 text-yellow-600'
                >
                  <Check />
                </span>
                <span
                  onClick={() => {
                    setSelectedStatus(commentHistory?.ticket.status)
                    setIsEditingStatus(false)
                  }}
                  // disabled={isUpdating}
                  className={`rounded py-1`}
                >
                  <X />
                </span>
              </div>
            </div>
          : <div className='mt-1 flex items-center gap-2'>
              <span
                className={`rounded-full px-3 py-1 text-sm font-medium ${
                  commentHistory?.ticket.status === 'Resolved' ? 'bg-green-100 text-green-800'
                  : commentHistory?.ticket.status === 'Pending' ? 'bg-yellow-100 text-yellow-800'
                  : commentHistory?.ticket.status === 'New' ? 'bg-blue-100 text-blue-800'
                  : commentHistory?.ticket.status === 'In progress' ? 'bg-orange-100 text-orange-800'
                  : commentHistory?.ticket.status === 'Closed' ? 'bg-gray-100 text-gray-800'
                  : commentHistory?.ticket.status === 'Awaiting Employee Response' ? 'bg-purple-100 text-purple-800'
                  : commentHistory?.ticket.status === 'On Hold' ? 'bg-amber-100 text-amber-800'
                  : commentHistory?.ticket.status === 'Cancelled' ? 'bg-red-100 text-red-800'
                  : 'bg-gray-100 text-gray-800'
                }`}
              >
                {commentHistory?.ticket.status}
              </span>
              <button
                onClick={() => setIsEditingStatus(true)}
                className='text-sm text-blue-500 hover:text-blue-700 hover:underline'
              >
                Change
              </button>
            </div>
          }
        </div>

        {/* Check-in/Check-out Times */}
        {commentHistory?.ticket?.checkin_time && (
          <>
            <div>
              <h3 className='text-sm font-medium'>Previous Check-in Time</h3>
              <p className='mt-1 text-lg font-medium'>
                {commentHistory?.checkinTime ? formatTimeFromTimestamp(commentHistory?.checkinTime) : 'No previous check-in'}
              </p>
            </div>

            <div>
              <h3 className='text-sm font-medium'>Applied Check-in Time</h3>
              <p className='mt-1 text-lg font-medium'>
                {formatTimeFromTimestamp(commentHistory?.ticket?.checkin_time) || 'Not checked in'}
              </p>
            </div>
          </>
        )}

        {commentHistory?.ticket.checkout_time && (
          <>
            <div>
              <h3 className='text-sm font-medium'>Previous Check-out Time</h3>
              <p className='mt-1 text-lg font-medium'>
                {commentHistory?.checkoutTime ? formatTimeFromTimestamp(commentHistory?.checkoutTime) : 'No previous check-out'}
              </p>
            </div>
            <div>
              <h3 className='text-sm font-medium'>Applied Check-out Time</h3>
              <p className='mt-1 text-lg font-medium'>
                {formatTimeFromTimestamp(commentHistory?.ticket?.checkout_time) || 'Not checked out'}
              </p>
            </div>
          </>
        )}
      </div>

      <div className='mt-6'>
        <h3 className='text-sm font-medium'>Description</h3>
        <p className={`mt-2 min-h-24 rounded-md p-4 ${theme === 'light-theme' ? 'bg-gray-50' : ''} `}>
          {commentHistory?.ticket?.description || 'No description provided'}
        </p>
      </div>
    </div>
  )
}
