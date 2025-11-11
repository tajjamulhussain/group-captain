import { useEffect } from 'react'
import { MessageCircle } from 'lucide-react'
import { useTheme } from '@src/hooks'
import { useTickets } from '@src/hooks/useTickets'

interface OldCommentsProps {
  id: string | undefined
  variant?: 'default' | 'management'
}

export const OldComments = ({ id, variant = 'default' }: OldCommentsProps) => {
  const { commentHistory, fetchAllCommentsRecord } = useTickets()
  const { theme } = useTheme()

  useEffect(() => {
    if (!id) return
    fetchAllCommentsRecord(`tickets/comments/${id}`)
  }, [fetchAllCommentsRecord, id])

  const containerClasses =
    variant === 'management'
      ? 'rounded-3xl border border-slate-200 bg-white p-6 text-slate-900 shadow-md sm:p-10'
      : 'overflow-hidden rounded-3xl border border-slate-100 bg-white/95 p-6 shadow-xl transition-all duration-300 hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900/80 sm:p-10'

  const badgeClasses =
    variant === 'management'
      ? 'inline-flex items-center gap-2 rounded-full bg-slate-200 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-slate-900'
      : 'inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-200'

  return (
    <section className={containerClasses}>
      <header className='flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between'>
        <div className='flex items-center gap-3'>
          <span className='flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white dark:bg-slate-200 dark:text-slate-900'>
            <MessageCircle size={22} />
          </span>
          <div>
            <h2
              className={`text-xl font-semibold ${
                variant === 'management' ? 'text-slate-900' : 'text-slate-900 dark:text-slate-50'
              }`}
            >
              Conversation
            </h2>
            <p
              className={`text-sm ${
                variant === 'management' ? 'text-slate-600' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              Stay updated with the latest replies
            </p>
          </div>
        </div>
        {commentHistory?.comments?.length ? (
          <span className={badgeClasses}>
            {commentHistory.comments.length}{' '}
            {commentHistory.comments.length === 1 ? 'comment' : 'comments'}
          </span>
        ) : null}
      </header>

      {commentHistory?.comments && commentHistory?.comments.length > 0 ? (
        <div
          className={`relative mt-10 space-y-6 before:absolute before:inset-y-0 before:left-[18px] before:w-px ${
            variant === 'management' ? 'before:bg-slate-200' : 'before:bg-gradient-to-b before:from-blue-100 before:to-transparent dark:before:from-blue-500/40'
          }`}
        >
          {commentHistory?.comments?.map((comment: any) => (
            <article
              key={comment?.id ?? `${comment?.user?.id}-${comment?.createdAt}`}
              className={`relative ml-10 rounded-3xl border p-5 text-sm leading-relaxed ${
                variant === 'management'
                  ? 'border-slate-200 bg-white text-slate-800 shadow-sm'
                  : `border-slate-100 bg-white/80 text-slate-700 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 ${
                      theme === 'light-theme'
                        ? 'supports-[backdrop-filter]:bg-white/70 backdrop-blur'
                        : 'supports-[backdrop-filter]:bg-slate-900/60 backdrop-blur'
                    }`
              }`}
            >
          <span
            className={`absolute -left-10 top-6 flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold text-white shadow-lg ring-4 ring-white ${
              variant === 'management' ? 'bg-slate-900' : 'bg-blue-600 dark:bg-blue-500 dark:ring-slate-900'
            }`}
          >
                {comment?.user?.first_name?.charAt(0)}
                {comment?.user?.last_name?.charAt(0)}
              </span>

              <div className='flex flex-wrap items-center justify-between gap-3'>
                <div>
                  <h3 className='text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300'>
                    {comment?.user?.first_name} {comment?.user?.last_name}
                  </h3>
                </div>
                <p className='text-xs font-medium text-slate-400 dark:text-slate-500'>
                  {new Date(comment.createdAt).toLocaleString(undefined, {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>

              <div className='mt-4 whitespace-pre-line'>{comment.comment.trim()}</div>
            </article>
          ))}
        </div>
      ) : (
        <div
          className={`mt-10 flex flex-col items-center justify-center rounded-3xl border border-dashed p-10 text-center ${
            variant === 'management'
              ? 'border-slate-200 bg-white text-slate-500'
              : 'border-slate-200 bg-white/60 text-slate-500 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-400'
          }`}
        >
          <MessageCircle className='mb-4 h-10 w-10' />
          <p className='text-sm font-medium'>No comments yet. Start the conversation!</p>
        </div>
      )}
    </section>
  )
}
