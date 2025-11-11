import { useEffect, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { useTickets } from '@src/hooks/useTickets'
import { dateFormat } from '@src/components/functions/functions'
import { Comments } from '@src/components/ticketDetails/comments/Comments'
import { OldComments } from '@src/components/ticketDetails/oldComments/OldComments'
import { TicketInfo } from '@src/components/ticketDetails/ticketInfo/TicketInfo'

interface TicketDetailsProps {
  variant?: 'default' | 'plain' | 'management'
}

export const TicketDetails = ({ variant = 'default' }: TicketDetailsProps) => {
  const { fetchAllCommentsRecord, commentHistory } = useTickets()
  const { id } = useParams()

  useEffect(() => {
    if (!id) return
    fetchAllCommentsRecord(`tickets/comments/${id}`)
  }, [fetchAllCommentsRecord, id])

  const statusAppearance = useMemo(() => {
    const status = commentHistory?.ticket?.status || 'Unknown'

    if (status === 'Resolved') return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200'
    if (status === 'Pending') return 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-200'
    if (status === 'New') return 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-200'
    if (status === 'In progress') return 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-200'
    if (status === 'Closed') return 'bg-slate-100 text-slate-700 dark:bg-slate-500/20 dark:text-slate-200'
    if (status === 'Awaiting Employee Response') return 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-200'
    if (status === 'On Hold') return 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200'
    if (status === 'Cancelled') return 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-200'

    return 'bg-slate-200 text-slate-700 dark:bg-slate-500/20 dark:text-slate-200'
  }, [commentHistory?.ticket?.status])

  const statusColorIndicator = useMemo(() => {
    const statusKey = (commentHistory?.ticket?.status || 'unknown').toLowerCase()
    const indicatorMap: Record<string, string> = {
      resolved: 'bg-emerald-400',
      pending: 'bg-amber-400',
      new: 'bg-blue-400',
      'in progress': 'bg-orange-400',
      closed: 'bg-slate-300',
      'awaiting employee response': 'bg-purple-400',
      'on hold': 'bg-indigo-400',
      cancelled: 'bg-rose-400',
    }

    return indicatorMap[statusKey] || 'bg-slate-300'
  }, [commentHistory?.ticket?.status])

  const statusTextColorManagement = useMemo(() => {
    const statusKey = (commentHistory?.ticket?.status || 'unknown').toLowerCase()
    const textMap: Record<string, string> = {
      resolved: 'text-emerald-200',
      pending: 'text-amber-200',
      new: 'text-blue-200',
      'in progress': 'text-orange-200',
      closed: 'text-slate-200',
      'awaiting employee response': 'text-purple-200',
      'on hold': 'text-indigo-200',
      cancelled: 'text-rose-200',
    }

    return textMap[statusKey] || 'text-slate-200'
  }, [commentHistory?.ticket?.status])

  if (variant === 'management') {
    const ticketTitle = commentHistory?.ticket?.title || `Ticket #${id ?? '—'}`
    const department = commentHistory?.ticket?.department
    const ticketUser = commentHistory?.ticket?.user
    const requesterName = ticketUser
      ? [ticketUser.first_name, ticketUser.last_name].filter(Boolean).join(' ')
      : undefined
    const createdDate = commentHistory?.ticket?.created_at ? dateFormat(commentHistory.ticket.created_at) : undefined

    return (
      <section className='min-h-screen bg-slate-100'>
        <div className='mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-10 sm:px-6 lg:px-8'>
          <section className='overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 text-slate-50 shadow-xl shadow-slate-900/20 sm:p-10'>
            <div className='flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between'>
              <div className='space-y-4'>
                <p className='text-xs font-semibold uppercase tracking-[0.4em] text-slate-200/70'>Service Desk</p>
                <h1 className='text-3xl font-semibold leading-tight sm:text-4xl'>{ticketTitle}</h1>
                <div className='flex flex-wrap items-center gap-3 text-sm text-slate-200/80'>
                  <span className='rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em]'>
                    Ticket #{commentHistory?.ticket?.id ?? id ?? '—'}
                  </span>
                  {department && (
                    <span className='rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em]'>
                      {department}
                    </span>
                  )}
                  {requesterName && <span className='text-sm font-medium text-slate-200/80'>Requested by {requesterName}</span>}
                </div>
              </div>

              <div className='flex flex-col items-start gap-4 text-left text-sm text-slate-100 sm:items-end sm:text-right'>
                <span className={`inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-wide shadow-sm backdrop-blur ${statusTextColorManagement}`}>
                  <span className={`h-2 w-2 rounded-full ${statusColorIndicator}`} />
                  {commentHistory?.ticket?.status || 'Unknown'}
                </span>
                {createdDate && <p className='text-xs text-slate-200/80'>Created on {createdDate}</p>}
              </div>
            </div>

            {commentHistory?.ticket?.description && (
              <div className='mt-6 rounded-2xl border border-white/15 bg-white/10 p-6 text-sm text-slate-100 shadow-inner shadow-slate-900/5 backdrop-blur-sm'>
                <h2 className='mb-2 text-xs font-semibold uppercase tracking-[0.35em] text-slate-200/80'>Quick summary</h2>
                <p className='leading-relaxed text-slate-100/90'>{commentHistory.ticket.description}</p>
              </div>
            )}
          </section>

          <div className='grid gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(280px,1fr)] lg:items-start'>
          <div className='space-y-6'>
            <OldComments id={id} variant='management' />
            <Comments id={id} variant='admin' />
          </div>
          <TicketInfo variant='management' />
          </div>
        </div>
      </section>
    )
  }

  const containerClasses =
    variant === 'plain'
      ? 'min-h-screen bg-white'
      : 'relative isolate min-h-[calc(100vh-120px)] overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900'

  const wrapperClasses = 'mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8'

  const headerClasses =
    variant === 'plain'
      ? 'rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm sm:p-10'
      : 'overflow-hidden rounded-3xl border border-slate-200/60 bg-white p-6 shadow-lg dark:border-white/10 dark:bg-slate-900/80 sm:p-10'

  const summaryClasses =
    variant === 'plain'
      ? 'mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600'
      : 'mt-6 rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600 shadow-inner dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300'

  const commentsVariant = variant === 'default' ? 'default' : 'admin'

  return (
    <section className={containerClasses}>
      {variant !== 'plain' && (
        <div className='absolute inset-x-0 -top-32 -z-10 flex justify-center opacity-20 dark:opacity-60'>
          <div className='h-64 w-64 rounded-full bg-blue-200 blur-3xl dark:bg-blue-900' />
        </div>
      )}

      <div className={wrapperClasses}>
        <header className={headerClasses}>
          <div className='grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center'>
            <div className='space-y-3'>
              <p className='text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-300'>Ticket details</p>
              <div className='space-y-2'>
                <h1 className='font-primary text-2xl font-semibold text-slate-900 dark:text-white sm:text-3xl'>
                  {commentHistory?.ticket?.title || 'Ticket'}
                </h1>
                <div className='flex flex-wrap items-center gap-3 text-sm font-medium text-slate-600 dark:text-slate-300'>
                  <span>Ticket #{commentHistory?.ticket?.id ?? id ?? '—'}</span>
                  {commentHistory?.ticket?.department && (
                    <span className='flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs uppercase tracking-wide text-slate-700 dark:bg-slate-800 dark:text-slate-200'>
                      {commentHistory?.ticket?.department}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className='flex flex-col items-end gap-3 text-right'>
              <span className={`rounded-full px-4 py-1 text-xs font-semibold uppercase tracking-wide ${statusAppearance}`}>
                {commentHistory?.ticket?.status || 'Unknown'}
              </span>
              {commentHistory?.ticket?.created_at && (
                <p className='text-xs text-slate-500 dark:text-slate-300'>
                  Created on {dateFormat(commentHistory?.ticket?.created_at)}
                </p>
              )}
            </div>
          </div>

          {commentHistory?.ticket?.description && (
            <div className={summaryClasses}>
              <h2 className='mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500'>Quick summary</h2>
              <p className='leading-relaxed'>{commentHistory?.ticket?.description}</p>
            </div>
          )}
        </header>

        <div className='flex flex-col-reverse gap-6 lg:grid lg:grid-cols-[minmax(0,1.65fr)_minmax(280px,1fr)] lg:items-start'>
          <div className='space-y-6'>
            <OldComments id={id} />
            <Comments id={id} variant={commentsVariant} />
          </div>
          <TicketInfo />
        </div>
      </div>
    </section>
  )
}
