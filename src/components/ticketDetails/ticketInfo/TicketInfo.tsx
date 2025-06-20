import { useState } from 'react'
import { Check, X } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { useAuth, useTheme } from '@src/hooks'
import { useTickets } from '@src/hooks/useTickets'
import { dateFormat, formatTimeFromTimestamp } from '@src/components/functions/functions'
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
          <h3 className='text-base font-medium sm:text-lg'>Ticked ID</h3>
          <p className='text-xs font-medium sm:text-sm'>{commentHistory?.ticket?.id || 'No title available'}</p>
        </div>

        <div className='space-y-2'>
          <h3 className='text-base font-medium sm:text-lg'>Title</h3>
          <p className='text-xs font-medium sm:text-sm'>{commentHistory?.ticket?.title || 'No title available'}</p>
        </div>

        <div className='space-y-2'>
          <h3 className='text-base font-medium sm:text-lg'>Department</h3>
          <p className='text-xs font-medium sm:text-sm'>{commentHistory?.ticket?.department || 'No department specified'}</p>
        </div>

        <div className='space-y-2'>
          <h3 className='text-base font-medium sm:text-lg'>Date Created</h3>
          <p className='text-xs font-medium sm:text-sm'>
            {commentHistory?.ticket.created_at ? dateFormat(commentHistory?.ticket.created_at) : 'No date available'}
          </p>
        </div>

        <div className='space-y-2'>
          <h3 className='text-base font-medium capitalize sm:text-lg'>Applied By</h3>

          <p className='text-xs font-medium sm:text-sm'>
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
        {[
          'Request for Extra Work Day',
          'Request for Checkin Time',
          'Request for Break Out Time',
          'Request for Break In Time',
          'Request Checkout Time',
        ].includes(commentHistory?.ticket.title as string) && (
          <div className='col-span-2'>
            <h3 className='text-base font-medium sm:text-lg'>Applied For</h3>
            {commentHistory?.ticket.title === 'Request for Extra Work Day' && commentHistory.ticket.dates ?
              <div className='mt-2 flex flex-wrap gap-4 text-xs font-medium sm:text-sm'>
                {commentHistory?.ticket.dates?.map((date, index) => (
                  <p key={index} className='text-sm font-medium'>
                    {dateFormat(date)}
                    {index !== (commentHistory?.ticket?.dates?.length ?? 0) - 1 && ' ,'}
                  </p>
                ))}
              </div>
            : <p className='mt-2 text-xs font-medium sm:text-sm'>{dateFormat(commentHistory?.ticket.date)}</p>}
          </div>
        )}

        {/* Check-in/Check-out Times */}
        {commentHistory?.ticket?.checkin_time && (
          <>
            <div className='space-y-2'>
              <h3 className='text-base font-medium sm:text-lg'>Previous Check-in Time</h3>
              <p className='text-xs font-medium sm:text-sm'>
                {commentHistory?.checkinTime ? formatTimeFromTimestamp(commentHistory?.checkinTime) : 'No previous check-in'}
              </p>
            </div>

            <div className='space-y-2'>
              <h3 className='text-base font-medium sm:text-lg'>Applied Check-in Time</h3>
              <p className='text-xs font-medium sm:text-sm'>
                {formatTimeFromTimestamp(commentHistory?.ticket?.checkin_time) || 'Not checked in'}
              </p>
            </div>
          </>
        )}

        {commentHistory?.ticket.checkout_time && (
          <>
            <div className='space-y-2'>
              <h3 className='text-base font-medium sm:text-lg'>Previous Check-out Time</h3>
              <p className='text-xs font-medium sm:text-sm'>
                {commentHistory?.checkoutTime ? formatTimeFromTimestamp(commentHistory?.checkoutTime) : 'No previous check-out'}
              </p>
            </div>
            <div className='space-y-2'>
              <h3 className='text-base font-medium sm:text-lg'>Applied Check-out Time</h3>
              <p className='text-xs font-medium sm:text-sm'>
                {formatTimeFromTimestamp(commentHistory?.ticket?.checkout_time) || 'Not checked out'}
              </p>
            </div>
          </>
        )}

        {/* break-in/break-out Times */}
        {commentHistory?.ticket?.break_in_time && (
          <>
            <div className='space-y-2'>
              <h3 className='text-base font-medium sm:text-lg'>Previous Break-in Time</h3>
              <p className='text-xs font-medium sm:text-sm'>
                {commentHistory?.breakinTime ? formatTimeFromTimestamp(commentHistory?.breakinTime) : 'No previous break-in'}
              </p>
            </div>

            <div className='space-y-2'>
              <h3 className='text-base font-medium sm:text-lg'>Applied Break-in Time</h3>
              <p className='text-xs font-medium sm:text-sm'>
                {formatTimeFromTimestamp(commentHistory?.ticket?.break_in_time) || 'Not break in'}
              </p>
            </div>
          </>
        )}

        {commentHistory?.ticket.break_out_time && (
          <>
            <div className='space-y-2'>
              <h3 className='text-base font-medium sm:text-lg'>Previous Break-out Time</h3>
              <p className='text-xs font-medium sm:text-sm'>
                {commentHistory?.breakoutTime ? formatTimeFromTimestamp(commentHistory?.breakoutTime) : 'No previous break-out'}
              </p>
            </div>
            <div className='space-y-2'>
              <h3 className='text-base font-medium sm:text-lg'>Applied Break-out Time</h3>
              <p className='text-xs font-medium sm:text-sm'>
                {formatTimeFromTimestamp(commentHistory?.ticket?.break_out_time) || 'Not break out'}
              </p>
            </div>
          </>
        )}
      </div>

      <div className='col-span-2 mt-3 space-y-2'>
        <h3 className='text-base font-medium sm:text-lg'>Status</h3>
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
