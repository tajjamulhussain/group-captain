import { useEffect } from 'react'
import { useTheme } from '@src/hooks'
import { useTickets } from '@src/hooks/useTickets'

export const OldComments = ({ id }: { id: string | undefined }) => {
  const { commentHistory, fetchAllCommentsRecord } = useTickets()
  const { theme } = useTheme()

  useEffect(() => {
    fetchAllCommentsRecord(`tickets/comments/${id}`)
  }, [])

  console.log('commentHistory', commentHistory)
  return (
    <div className='rounded-xl shadow-md'>
      <div className='p-6'>
        <h2 className='mb-6 border-b pb-2 text-2xl font-bold'>
          Comments
          {commentHistory && commentHistory?.comments?.length > 0 && (
            <span className='ml-2 text-sm font-normal'>
              ({commentHistory?.comments?.length} {commentHistory?.comments?.length === 1 ? 'comment' : 'comments'})
            </span>
          )}
        </h2>

        {commentHistory?.comments && commentHistory?.comments.length > 0 ?
          <div className='space-y-4'>
            {commentHistory?.comments?.map((comment: any, index: any) => (
              <div
                key={index}
                className={`rounded-lg p-4 ${index % 2 === 0 ? ` ${theme === 'light-theme' && 'bg-gray-50'} ` : ''} border`}
              >
                <div className='mb-3 flex items-center'>
                  <div className='flex items-center'>
                    <div className='mr-3 flex h-8 w-8 items-center justify-center rounded-full'>
                      <span className='text-md font-medium capitalize text-indigo-600'>
                        {comment?.user?.first_name?.charAt(0)}
                        {comment?.user?.last_name?.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h4 className='text-lg font-semibold capitalize text-gray-800'>
                        {comment?.user?.first_name} {comment?.user?.last_name}
                      </h4>
                      {/* <p className='text-xs'>{new Date(comment.createdAt).toLocaleString()}</p> */}
                      <p className='text-xs'>
                        {new Date(comment.createdAt).toLocaleString(undefined, {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </div>
                </div>
                <p className='overflow-hidden whitespace-pre-line break-words pl-11'>
                  {comment.comment.split('\n').map((paragraph: any, i: any) => (
                    <span key={i}>
                      {paragraph}
                      <br />
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        : <div className='py-8 text-center'>
            <div className='mx-auto mb-4 h-24 w-24'>
              <svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={1}
                  d='M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z'
                />
              </svg>
            </div>
            <p className=''>No comments yet. Be the first to comment!</p>
          </div>
        }
      </div>
    </div>
  )
}
