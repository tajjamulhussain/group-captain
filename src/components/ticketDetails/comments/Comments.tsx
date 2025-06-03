import { ChangeEvent, FormEvent, useState } from 'react'
import { useTickets } from '@src/hooks/useTickets'
import { Button } from '@src/components/ui/button'

export const Comments = ({ id }: { id: string | undefined }) => {
  const { handleAddTicketRecord, fetchAllCommentsRecord } = useTickets()
  const [comment, setComment] = useState('')

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setComment(e.target.value)
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!id) {
      console.error('Ticket ID is missing')
      return
    }
    const ticketId = Number(id)
    setComment('')
    await handleAddTicketRecord('tickets/comments', { comment, ticketId })
    await fetchAllCommentsRecord(`tickets/comments/${id}`)
  }
  return (
    <form onSubmit={handleSubmit} className='space-y-5 p-2 px-1'>
      <div className='space-y-2'>
        <label className='ml-1 flex items-center justify-between text-nowrap font-sans font-semibold tracking-wide text-foreground'>
          Write Comment...
        </label>
        <textarea
          value={comment}
          onChange={handleChange}
          placeholder='Type your comment'
          className='placeholder:text-foreground-varient block min-h-48 w-full rounded-md border-2 bg-content1 px-2 py-1.5 pl-4 text-foreground shadow-sm outline-none sm:text-sm sm:leading-6'
        ></textarea>
      </div>
      <div className='flex justify-center'>
        <Button type='submit'>Submit</Button>
      </div>
    </form>
  )
}
