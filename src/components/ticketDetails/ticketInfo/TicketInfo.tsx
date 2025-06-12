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
    <div className='mb-8 rounded-lg border p-4 font-primary shadow-md sm:p-6'>
      <h2 className='mb-4 text-lg font-semibold sm:text-xl'>Ticket Information</h2>

      <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
        <div className='space-y-2'>
          <h3 className='text-xs font-medium sm:text-sm'>Title</h3>
          <p className='text-base font-medium sm:text-lg'>{commentHistory?.ticket?.title || 'No title available'}</p>
        </div>

        <div className='space-y-2'>
          <h3 className='text-xs font-medium sm:text-sm'>Department</h3>
          <p className='text-base font-medium sm:text-lg'>{commentHistory?.ticket?.department || 'No department specified'}</p>
        </div>

        <div className='space-y-2'>
          <h3 className='text-xs font-medium sm:text-sm'>Applied By</h3>

          <p className='text-base font-medium capitalize sm:text-lg'>
            {user?.roles[0].name === 'admin' || user?.roles[0].name === 'hr' ?
              <a target='_blank' href={`/users/user-data/?id=${commentHistory?.ticket.user?.id}`}>
                {commentHistory?.ticket?.user?.first_name + ' ' + commentHistory?.ticket?.user?.last_name || 'Unknown user'}
              </a>
            : <div>
                {commentHistory?.ticket?.user?.first_name + ' ' + commentHistory?.ticket?.user?.last_name || 'Unknown user'}
              </div>
            }
          </p>
        </div>

        {(commentHistory?.ticket.title === 'Request for Extra Work Day' ||
          commentHistory?.ticket.title === 'Request for Checkin Time' ||
          commentHistory?.ticket.title === 'Request for Break Out Time' ||
          commentHistory?.ticket.title === 'Request for Break In Time' ||
          commentHistory?.ticket.title === 'Request Checkout Time') && (
          <div className='space-y-2'>
            <h3 className='text-xs font-medium sm:text-sm'>Applied For Date</h3>
            <p className='text-base font-medium sm:text-lg'>{commentHistory.ticket.date || '-'}</p>
          </div>
        )}

        <div className='space-y-2'>
          <h3 className='text-xs font-medium sm:text-sm'>Date Created</h3>
          <p className='text-base font-medium sm:text-lg'>
            {commentHistory?.ticket.created_at ?
              new Date(commentHistory?.ticket?.created_at).toLocaleDateString()
            : 'No date available'}
          </p>
        </div>

        {/* Check-in/Check-out Times */}
        {commentHistory?.ticket?.checkin_time && (
          <>
            <div className='space-y-2'>
              <h3 className='text-xs font-medium sm:text-sm'>Previous Check-in Time</h3>
              <p className='text-base font-medium sm:text-lg'>
                {commentHistory?.checkinTime ? formatTimeFromTimestamp(commentHistory?.checkinTime) : 'No previous check-in'}
              </p>
            </div>

            <div className='space-y-2'>
              <h3 className='text-xs font-medium sm:text-sm'>Applied Check-in Time</h3>
              <p className='text-base font-medium sm:text-lg'>
                {formatTimeFromTimestamp(commentHistory?.ticket?.checkin_time) || 'Not checked in'}
              </p>
            </div>
          </>
        )}

        {commentHistory?.ticket.checkout_time && (
          <>
            <div className='space-y-2'>
              <h3 className='text-xs font-medium sm:text-sm'>Previous Check-out Time</h3>
              <p className='text-base font-medium sm:text-lg'>
                {commentHistory?.checkoutTime ? formatTimeFromTimestamp(commentHistory?.checkoutTime) : 'No previous check-out'}
              </p>
            </div>
            <div className='space-y-2'>
              <h3 className='text-xs font-medium sm:text-sm'>Applied Check-out Time</h3>
              <p className='text-base font-medium sm:text-lg'>
                {formatTimeFromTimestamp(commentHistory?.ticket?.checkout_time) || 'Not checked out'}
              </p>
            </div>
          </>
        )}

        {/* break-in/break-out Times */}
        {commentHistory?.ticket?.break_in_time && (
          <>
            <div className='space-y-2'>
              <h3 className='text-xs font-medium sm:text-sm'>Previous Break-in Time</h3>
              <p className='text-base font-medium sm:text-lg'>
                {commentHistory?.breakinTime ? formatTimeFromTimestamp(commentHistory?.breakinTime) : 'No previous break-in'}
              </p>
            </div>

            <div className='space-y-2'>
              <h3 className='text-xs font-medium sm:text-sm'>Applied Break-in Time</h3>
              <p className='text-base font-medium sm:text-lg'>
                {formatTimeFromTimestamp(commentHistory?.ticket?.break_in_time) || 'Not break in'}
              </p>
            </div>
          </>
        )}

        {commentHistory?.ticket.break_out_time && (
          <>
            <div className='space-y-2'>
              <h3 className='text-xs font-medium sm:text-sm'>Previous Break-out Time</h3>
              <p className='text-base font-medium sm:text-lg'>
                {commentHistory?.breakoutTime ? formatTimeFromTimestamp(commentHistory?.breakoutTime) : 'No previous break-out'}
              </p>
            </div>
            <div className='space-y-2'>
              <h3 className='text-xs font-medium sm:text-sm'>Applied Break-out Time</h3>
              <p className='text-base font-medium sm:text-lg'>
                {formatTimeFromTimestamp(commentHistory?.ticket?.break_out_time) || 'Not break out'}
              </p>
            </div>
          </>
        )}
      </div>

      <div className='col-span-2 mt-3 space-y-2'>
        <h3 className='text-xs font-medium sm:text-sm'>Status</h3>
        {isEditingStatus ?
          <div className='flex items-center gap-2'>
            <select
              value={selectedStatus || commentHistory?.ticket.status}
              onChange={(e) => {
                setSelectedStatus(e.target.value), commentHistory?.ticket.status
              }}
              className='w-fit max-w-[80%] rounded-md border border-divider bg-content1 px-3 py-1.5 text-sm capitalize text-foreground outline-none sm:text-base'
              disabled={isUpdating}
            >
              {correctStatusOption.map((option) => (
                <option key={option.value} value={option.value}>
                  {option?.label}
                </option>
              ))}
            </select>
            <div className='flex gap-1 sm:gap-2'>
              <button
                onClick={handleStatusChange}
                disabled={isUpdating}
                className='rounded p-1 text-yellow-600 hover:bg-yellow-50'
              >
                <Check size={18} />
              </button>
              <button
                onClick={() => {
                  setSelectedStatus(commentHistory?.ticket.status)
                  setIsEditingStatus(false)
                }}
                disabled={isUpdating}
                className='rounded p-1 hover:bg-gray-50'
              >
                <X size={18} />
              </button>
            </div>
          </div>
        : <div className='flex items-center gap-2'>
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-medium sm:px-3 sm:py-1 sm:text-sm ${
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
              disabled={
                commentHistory?.ticket.status === 'Resolved' && user?.roles[0].name !== 'admin' && user?.roles[0].name !== 'hr' ?
                  true
                : false
              }
              onClick={() => setIsEditingStatus(true)}
              className={`text-xs sm:text-sm ${commentHistory?.ticket?.status === 'Resolved' && user?.roles[0].name !== 'admin' && user?.roles[0].name !== 'hr' ? 'pointer-events-none hidden text-gray-400' : 'text-blue-500'} `}
            >
              Change
            </button>
            {/* <Pen size={14} /> */}
          </div>
        }
      </div>

      <div className='mt-6 space-y-2'>
        <h3 className='text-xs font-medium sm:text-sm'>Description</h3>
        <p className={`min-h-24 rounded-md p-3 text-sm sm:p-4 sm:text-base ${theme === 'light-theme' ? 'bg-gray-50' : ''}`}>
          {commentHistory?.ticket?.description || 'No description provided'}
        </p>
      </div>
    </div>
  )
}
