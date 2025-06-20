import { Button } from '@src/components/ui/button'

interface footerPropsType {
  handlePageIncDec: (inc: string) => void
  page: any
  totalPages: any
  pagination: any
}

export const FooterButtons = ({ handlePageIncDec, page, totalPages, pagination }: footerPropsType) => {
  return (
    <>
      <div className='mt-5 flex justify-center gap-2 text-white'>
        <Button
          icon={'chevron-left'}
          size='xs'
          shadow='md'
          variant='flat'
          rounded='md'
          onClick={() => handlePageIncDec('dec')}
          // onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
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
          onClick={() => handlePageIncDec('inc')}
          // onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={page === totalPages}
        />
      </div>
    </>
  )
}
