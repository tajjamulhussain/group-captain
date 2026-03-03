import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Check, Info, X } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { useTickets } from '@src/hooks/useTickets'
import { dateFormat, formatTimeFromTimestamp } from '@src/components/functions/functions'
import { adminStatusOptions, userStatusOption } from '@src/components/ticketDetails/ticketInfo/data'

const statusColors: Record<string, string> = {
  Resolved: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200',
  Pending: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-200',
  New: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-200',
  'In progress': 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-200',
  Closed: 'bg-slate-200 text-slate-700 dark:bg-slate-500/20 dark:text-slate-200',
  'Awaiting Employee Response': 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-200',
  'On Hold': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200',
  Cancelled: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-200',
}

const InfoBlock = ({
  label,
  children,
  tone = 'default',
  className = '',
  variant = 'default',
}: {
  label: string
  children: ReactNode
  tone?: 'default' | 'highlight'
  className?: string
  variant?: 'default' | 'management'
}) => {
  const baseClasses =
    tone === 'highlight'
      ? variant === 'management'
        ? 'border-blue-200 bg-blue-50'
        : 'border-blue-200 bg-blue-50 dark:bg-blue-500/10'
      : variant === 'management'
        ? 'border-slate-200 bg-white'
        : 'border-slate-200 bg-white dark:bg-slate-900'

  const labelClasses =
    variant === 'management'
      ? 'text-xs font-semibold uppercase tracking-wide text-slate-500'
      : 'text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500'

  const contentClasses =
    variant === 'management'
      ? 'mt-2 text-sm font-medium text-slate-900'
      : 'mt-2 text-sm font-medium text-slate-900 dark:text-slate-100'

  return (
    <div
      className={`rounded-2xl border p-4 shadow-sm transition ${
        variant === 'management' ? 'border-slate-200' : 'dark:border-slate-800'
      } ${baseClasses} ${className}`}
    >
      <span className={labelClasses}>{label}</span>
      <div className={contentClasses}>{children}</div>
    </div>
  )
}

export const TicketInfo = ({
  variant = 'default',
  className = '',
}: {
  variant?: 'default' | 'management'
  className?: string
}) => {
  const { commentHistory, handleUpdateTicketRecord, fetchAllCommentsRecord } = useTickets()
  const { user } = useAuth()
  const [isEditingStatus, setIsEditingStatus] = useState(false)
  const [selectedStatus, setSelectedStatus] = useState(commentHistory?.ticket.status)
  const [isUpdating, setIsUpdating] = useState(false)

  const { id } = useParams()

  useEffect(() => {
    if (commentHistory?.ticket?.status) {
      setSelectedStatus(commentHistory.ticket.status)
    }
  }, [commentHistory?.ticket?.status])

  const correctStatusOption = useMemo(
    () => (user?.roles?.[0]?.name === 'admin' || user?.roles?.[0]?.name === 'hr' || user?.roles?.[0]?.name === 'msi' ? adminStatusOptions : userStatusOption),
    [user?.roles]
  )

  const handleStatusChange = async () => {
    if (!commentHistory?.ticket.id) return

    setIsUpdating(true)
    try {
      await handleUpdateTicketRecord(`tickets/${id}/resolve`, { status: selectedStatus })
    } catch (error) {
      console.error('Failed to update status:', error)
      setSelectedStatus(commentHistory?.ticket?.status)
    } finally {
      fetchAllCommentsRecord(`tickets/comments/${id}`)
      setIsUpdating(false)
      setIsEditingStatus(false)
    }
  }

  const canEditStatus =
    commentHistory?.ticket.status !== 'Resolved' || user?.roles?.[0]?.name === 'admin' || user?.roles?.[0]?.name === 'hr' || user?.roles?.[0]?.name === 'msi'

  const appliedForMatches = [
    'Request for Extra Work Day',
    'Request for Checkin Time',
    'Request for Break Out Time',
    'Request for Break In Time',
    'Request Checkout Time',
  ].includes(commentHistory?.ticket?.title as string)

  const statusClass = statusColors[commentHistory?.ticket?.status ?? ''] || 'bg-slate-100 text-slate-700'

  const selectClasses =
    variant === 'management'
      ? 'w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm capitalize text-slate-900 outline-none transition focus:border-blue-300 focus:ring-2 focus:ring-blue-200'
      : 'w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm capitalize text-slate-900 outline-none transition focus:border-blue-300 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500 dark:focus:ring-blue-500/40'

  return (
    <aside className={`space-y-6 overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm sm:p-8 ${className}`}>
      <header className='flex items-start gap-3'>
        <span className='flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-white dark:bg-slate-200 dark:text-slate-900'>
          <Info size={20} />
        </span>
        <div>
          <h2 className='text-lg font-semibold text-slate-900'>Ticket Information</h2>
          <p className='text-xs text-slate-900'>Key details and audit trail</p>
        </div>
      </header>

      <div className='grid grid-cols-1 gap-4 text-sm'>
        <InfoBlock
          label='Applied By'
          className={variant === 'management' ? 'shadow-sm' : ''}
          variant={variant}
        >
          {user?.roles?.[0]?.name === 'admin' || user?.roles?.[0]?.name === 'hr' ? (
            <a
              target='_blank'
              rel='noreferrer'
              href={`/users/user-data/?id=${commentHistory?.ticket?.user?.id}`}
              className='text-blue-600 transition hover:text-blue-700 dark:text-blue-300 dark:hover:text-blue-200'
            >
              {commentHistory?.ticket?.user?.first_name + ' ' + commentHistory?.ticket?.user?.last_name || 'Unknown user'}
            </a>
          ) : (
            commentHistory?.ticket?.user?.first_name + ' ' + commentHistory?.ticket?.user?.last_name || 'Unknown user'
          )}
        </InfoBlock>

        {appliedForMatches && (
          <InfoBlock label='Applied For' tone='highlight' variant={variant}>
            {commentHistory?.ticket?.title === 'Request for Extra Work Day' && commentHistory?.ticket?.dates ? (
              <div className='mt-1 flex flex-wrap gap-2'>
                {commentHistory?.ticket?.dates?.map((date: string) => (
                  <span
                    key={date}
                    className='rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-900 shadow-sm'
                  >
                    {dateFormat(date)}
                  </span>
                ))}
              </div>
            ) : (
              <span>{commentHistory?.ticket?.date ? dateFormat(commentHistory?.ticket?.date) : '—'}</span>
            )}
          </InfoBlock>
        )}

        {commentHistory?.ticket?.checkin_time && (
          <>
            <InfoBlock label='Previous Check-in Time' variant={variant}>
              {commentHistory?.checkinTime ? formatTimeFromTimestamp(commentHistory?.checkinTime) : 'No previous check-in'}
            </InfoBlock>
            <InfoBlock label='Applied Check-in Time' variant={variant}>
              {formatTimeFromTimestamp(commentHistory?.ticket?.checkin_time) || 'Not checked in'}
            </InfoBlock>
          </>
        )}

        {commentHistory?.ticket?.checkout_time && (
          <>
            <InfoBlock label='Previous Check-out Time' variant={variant}>
              {commentHistory?.checkoutTime ? formatTimeFromTimestamp(commentHistory?.checkoutTime) : 'No previous check-out'}
            </InfoBlock>
            <InfoBlock label='Applied Check-out Time' variant={variant}>
              {formatTimeFromTimestamp(commentHistory?.ticket?.checkout_time) || 'Not checked out'}
            </InfoBlock>
          </>
        )}

        {commentHistory?.ticket?.break_in_time && (
          <>
            <InfoBlock label='Previous Break-in Time' variant={variant}>
              {commentHistory?.breakinTime ? formatTimeFromTimestamp(commentHistory?.breakinTime) : 'No previous break-in'}
            </InfoBlock>
            <InfoBlock label='Applied Break-in Time' variant={variant}>
              {formatTimeFromTimestamp(commentHistory?.ticket?.break_in_time) || 'Not break in'}
            </InfoBlock>
          </>
        )}

        {commentHistory?.ticket?.break_out_time && (
          <>
            <InfoBlock label='Previous Break-out Time' variant={variant}>
              {commentHistory?.breakoutTime ? formatTimeFromTimestamp(commentHistory?.breakoutTime) : 'No previous break-out'}
            </InfoBlock>
            <InfoBlock label='Applied Break-out Time' variant={variant}>
              {formatTimeFromTimestamp(commentHistory?.ticket?.break_out_time) || 'Not break out'}
            </InfoBlock>
          </>
        )}
      </div>

      <div className='space-y-3 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm'>
        <h3 className='text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500'>Status</h3>
        {isEditingStatus ? (
          <div className='flex items-center gap-2'>
            <select
              value={selectedStatus || commentHistory?.ticket?.status}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className={selectClasses}
              disabled={isUpdating}
            >
              {correctStatusOption.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <div className='flex gap-1 sm:gap-2'>
              <button
                onClick={handleStatusChange}
                disabled={isUpdating}
                className='rounded-xl bg-emerald-500/10 p-2 text-emerald-600 transition hover:bg-emerald-500/20 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-emerald-400/10 dark:text-emerald-200'
              >
                <Check size={18} />
              </button>
              <button
                onClick={() => {
                  setSelectedStatus(commentHistory?.ticket?.status)
                  setIsEditingStatus(false)
                }}
                disabled={isUpdating}
                className='rounded-xl bg-rose-500/10 p-2 text-rose-500 transition hover:bg-rose-500/20 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-rose-400/10 dark:text-rose-200'
              >
                <X size={18} />
              </button>
            </div>
          </div>
        ) : (
          <div className='flex flex-wrap items-center gap-3'>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide sm:text-sm ${statusClass}`}>
              {commentHistory?.ticket?.status}
            </span>
            {canEditStatus && (
              <button
                onClick={() => setIsEditingStatus(true)}
                className='text-xs font-semibold uppercase tracking-wide text-blue-500 transition hover:text-blue-600 dark:text-blue-300 dark:hover:text-blue-200'
              >
                Change
              </button>
            )}
          </div>
        )}
      </div>
    </aside>
  )
}
