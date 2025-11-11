import { ChangeEvent, FormEvent, useMemo, useState } from 'react'
import { MessageSquare } from 'lucide-react'
import { useTickets } from '@src/hooks/useTickets'
import { Button } from '@src/components/ui/button'

interface CommentsProps {
  id: string | undefined
  variant?: 'default' | 'admin'
}

export const Comments = ({ id, variant = 'default' }: CommentsProps) => {
  const { handleAddTicketRecord, fetchAllCommentsRecord } = useTickets()
  const [comment, setComment] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setComment(e.target.value)
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!id || comment.trim().length === 0) {
      console.error('Ticket ID is missing')
      return
    }
    const ticketId = Number(id)
    setIsSubmitting(true)

    try {
      await handleAddTicketRecord('tickets/comments', { comment: comment.trim(), ticketId })
      setComment('')
      await fetchAllCommentsRecord(`tickets/comments/${id}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  const remainingCharacters = useMemo(() => 1000 - comment.length, [comment.length])
  const containerClasses =
    variant === 'admin' ?
      'rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8'
    : 'group relative overflow-hidden rounded-3xl border border-slate-100 bg-white/90 p-6 shadow-lg transition-all duration-300 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/80 sm:p-8'

  return (
    <form onSubmit={handleSubmit} className={containerClasses}>
      {variant !== 'admin' && (
        <div className='pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-blue-100 opacity-40 blur-3xl' />
      )}

      <div className='relative space-y-4'>
        <div className='flex items-center gap-3'>
          <span className='flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-600'>
            <MessageSquare size={20} />
          </span>
          <div>
            <p className='text-sm font-semibold uppercase tracking-wide text-slate-400'>Add a comment</p>
            <h3 className='text-lg font-semibold text-slate-800'>Share updates or ask a question</h3>
          </div>
        </div>

        <div className='space-y-2'>
          <textarea
            value={comment}
            onChange={handleChange}
            placeholder='Type your comment'
            maxLength={1000}
            className='min-h-48 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-inner outline-none transition focus:border-blue-300 focus:ring-2 focus:ring-blue-200'
          />
          <div className='flex items-center justify-between text-xs text-slate-400'>
            <span>Markdown not supported — plain text only</span>
            <span>{remainingCharacters} characters left</span>
          </div>
        </div>

        <div className='flex justify-end'>
          <Button
            type='submit'
            disabled={!comment.trim() || isSubmitting}
            isLoading={isSubmitting}
            icon={!isSubmitting ? 'send' : undefined}
            iconPlacement='end'
          >
            Post comment
          </Button>
        </div>
      </div>
    </form>
  )
}
