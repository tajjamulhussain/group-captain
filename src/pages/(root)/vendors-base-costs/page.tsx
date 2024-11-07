import { useEffect, useState } from 'react'
import { getRecordsApi } from '@src/api/endpoints'
import { Button } from '@src/components/ui/button'
import { Icon } from '@src/components/ui/icon'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export default function VandorBaseCosts() {
  const [data, setData] = useState<{
    data: any
    meta: {
      currentPage: number
      firstPage: number
      firstPageUrl: string
      lastPage: number
      lastPageUrl: string
      nextPageUrl: string
      previousPageUrl: string
      perPage: number
      total: number
    }
  } | null>(null)
  const table = 'vendor_base_costs'

  useEffect(() => {
    const fetchdata = async () => {
      const res: any = await getRecordsApi(`/records/${table}`, { page: 1, perPage: 20 })
      if (res.code === 200) {
        setData(res.result)
      }
    }
    fetchdata()
  }, [])

  const handleNextPage = async (page: number) => {
    const res: any = await getRecordsApi(`/records/${table}`, { page: page, perPage: 20 })
    if (res.code === 200) {
      setData(res.result)
    }
  }
  const handlePrevPage = async (page: number) => {
    const res: any = await getRecordsApi(`/records/${table}`, { page: page, perPage: 20 })
    if (res.code === 200) {
      setData(res.result)
    }
  }

  return (
    <>
      {data && (
        <>
          <Table>
            <TableHead data={data.data?.[0]} />
            <TableRow data={data.data} />
          </Table>
          <div className='flex w-full items-center justify-between bg-bg-variant'>
            <Button
              size='sm'
              disabled={!data?.meta.previousPageUrl}
              color={!data?.meta.previousPageUrl ? 'default' : 'primary'}
              onClick={() => data?.meta.previousPageUrl && handlePrevPage(data?.meta.currentPage - 1)}
            >
              <Icon name='arrow-left' /> Previous
            </Button>
            <div className='font-primary text-xs font-semibold text-forground-100'>
              Total pages: <span className='font-body text-base'>{data?.meta.lastPage}</span> | Current page:{' '}
              <span className='font-body text-base'>{data.meta.currentPage}</span> | Total entries: {data?.meta.total} | Entries
              per page: <span className='font-body text-base'>{data?.meta.perPage}</span>
            </div>
            <Button
              size='sm'
              disabled={!data?.meta.nextPageUrl}
              color={!data?.meta.nextPageUrl ? 'default' : 'primary'}
              onClick={() => data?.meta.nextPageUrl && handleNextPage(data?.meta.currentPage + 1)}
            >
              Next
              <Icon name='arrow-right' />
            </Button>
          </div>
        </>
      )}
    </>
  )
}
