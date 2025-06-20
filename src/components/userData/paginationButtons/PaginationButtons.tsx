import { Dispatch, SetStateAction } from 'react'
import { useLeave } from '@src/hooks/useLeave'
import { Button } from '@src/components/ui/button'

interface paginationPropsType {
  page: number
  setPage: Dispatch<SetStateAction<number>>
}
export const PaginationButtons = ({ page, setPage }: paginationPropsType) => {
  const { pagination } = useLeave()
  const totalPages = pagination?.last_page ?? 1
  return (
    <div className='space-y-3 pt-3'>
      <div className='mt-3 flex justify-center gap-2 text-white'>
        <Button
          icon={'chevron-left'}
          size='xs'
          shadow='md'
          variant='flat'
          rounded='md'
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={page === 1}
        />

        <Button
          className={`cursor-default rounded border-none bg-foreground px-3 py-1 text-background transition`}
          size='xs'
          shadow='md'
          variant='flat'
          rounded='full'
        >
          {pagination?.current_page}
        </Button>

        <Button
          icon={'chevron-right'}
          size='xs'
          shadow='md'
          variant='flat'
          rounded='md'
          onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={page === totalPages}
        />
      </div>
    </div>
  )
}
