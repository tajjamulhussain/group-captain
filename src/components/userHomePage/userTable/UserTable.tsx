import { useState } from 'react'
import { useCheckin } from '@src/hooks/useCheckin'
import { CheckinCheckoutTable } from '@src/components/checkinCheckoutsWithFilters/checkinCheckoutTable/CheckinCheckoutTable'
import { FooterButtons } from '@src/components/checkinCheckoutsWithFilters/footerButtons/FooterButtons'
import { TopBarFilters } from '@src/components/checkinCheckoutsWithFilters/topBarFilters/TopBarFilters'

export const UserTable = ({ header = true }: { header?: boolean }) => {
  const { pagination } = useCheckin()

  const [page, setPage] = useState(1)

  const totalPages = pagination?.last_page ?? 1

  const handlePageIncDec = (incDec: string) => {
    if (incDec === 'dec') {
      setPage((prev) => Math.max(prev - 1, 1))
    } else if (incDec === 'inc') {
      setPage((prev) => Math.min(prev + 1, totalPages))
    }
  }

  return (
    <div>
      {header && (
        <h3 className='bg-black px-3 py-1 font-primary text-xl font-semibold text-white dark-theme:bg-white/95 dark-theme:text-black'>
          Check in Check out History
        </h3>
      )}
      <TopBarFilters page={page} setPage={setPage} />
      <CheckinCheckoutTable
      //  page={page}
      />
      <FooterButtons handlePageIncDec={handlePageIncDec} page={page} totalPages={totalPages} pagination={pagination} />
    </div>
  )
}
