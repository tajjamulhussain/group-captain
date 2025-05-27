import { useState } from 'react'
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
    user?.roles[0].name === 'admin' || user?.roles[0].name === 'hr' ?
      //  ||
      // (user?.roles[0].name === 'manager' && user.department === 'MSI') ||
      // (user?.roles[0].name === 'manager' && user.department === 'Admin')
      adminStatusOptions
    : user?.roles[0].name === 'employee' ? userStatusOption
    : []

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

  const currentStatus = correctStatusOption.find((option) => option.value === commentHistory?.ticket?.status)

  return (
    <div className='mb-8 rounded-lg border p-6 shadow-md'>
      <h2 className='mb-4 font-primary text-xl font-semibold'>Ticket Information</h2>

      <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
        <div>
          <h3 className='text-sm font-medium'>Title</h3>
          <p className='mt-1 text-lg font-medium'>{commentHistory?.ticket?.title || 'No title available'}</p>
        </div>

        <div>
          <h3 className='text-sm font-medium'>Status</h3>
          {isEditingStatus ?
            <div className='mt-1'>
              <select
                value={selectedStatus || commentHistory?.ticket.status}
                onChange={(e) => {
                  setSelectedStatus(e.target.value), commentHistory?.ticket.status
                }}
                className='w-full rounded-md border p-2 text-lg focus:ring-2 focus:ring-blue-500'
                disabled={isUpdating}
              >
                {correctStatusOption.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option?.label}
                  </option>
                ))}
              </select>
              <div className='mt-2 flex gap-2'>
                <button
                  onClick={handleStatusChange}
                  disabled={isUpdating}
                  className='flex-1 rounded bg-blue-500 px-3 py-1 text-white hover:bg-blue-600 disabled:bg-blue-300'
                >
                  {isUpdating ? 'Saving...' : 'Save'}
                </button>
                <button
                  onClick={() => {
                    setSelectedStatus(commentHistory?.ticket.status)
                    setIsEditingStatus(false)
                  }}
                  disabled={isUpdating}
                  className={`flex-1 rounded px-3 py-1 ${theme === 'light-theme' ? 'bg-gray-300 hover:bg-gray-400 disabled:bg-gray-200' : 'bg-white text-black'} `}
                >
                  Cancel
                </button>
              </div>
            </div>
          : <div className='mt-1 flex items-center gap-2'>
              <span className={`rounded-full px-3 py-1 text-sm font-medium ${currentStatus?.color}`}>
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
