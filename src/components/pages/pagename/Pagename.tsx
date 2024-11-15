import { useEffect, useState } from 'react'
import { getRecordsApi } from '@src/api/endpoints'
import { sidebarData } from '@src/layouts/rootLayout/sidebarData'
import { PageTransition } from '@src/components/animations'
import { NotFound } from '@src/components/pages/notFound/NotFound'
import { Button } from '@src/components/ui/button'
import { Icon } from '@src/components/ui/icon'
import { Loader } from '@src/components/ui/loader'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const Pagename = ({ pagename }: { pagename: string | undefined }) => {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<{
    message: string
    data?: any
    meta?: {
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

  const normalizedPagename = pagename ? `/${pagename}`.toLowerCase() : ''

  const table = sidebarData.find((item) =>
    pagename === '/' ? item.path === pagename : item.path.toLowerCase() === normalizedPagename,
  )

  useEffect(() => {
    if (table) {
      const fetchData = async () => {
        setLoading(true)
        try {
          const res: any = await getRecordsApi(`/records/${table.table}`, { page: 1, perPage: 20 })
          if (res.code === 200) {
            setData({ message: res.message, data: res.result.data, meta: res.result.meta })
          } else {
            setData({ message: 'Failed to fetch data (non-200 response)' })
          }
        } catch (error) {
          console.error('Error fetching data:', error)
          setData({ message: 'Failed to fetch data' })
        } finally {
          setLoading(false)
        }
      }
      fetchData()
    }
  }, [table])

  const handleNextPage = async (page: number) => {
    setLoading(true)
    try {
      const res: any = await getRecordsApi(`/records/${table?.table}`, { page: page, perPage: 20 })
      if (res.code === 200) {
        setData({ message: res.message, data: res.result.data, meta: res.result.meta })
      }
    } catch (error) {
      setData({ message: 'Failed to fetch data' })
    } finally {
      setLoading(false)
    }
  }
  const handlePrevPage = async (page: number) => {
    setLoading(true)
    try {
      const res: any = await getRecordsApi(`/records/${table?.table}`, { page: page, perPage: 20 })
      if (res.code === 200) {
        setData({ message: res.message, data: res.result.data, meta: res.result.meta })
      }
    } catch (error) {
      setData({ message: 'Failed to fetch data' })
    } finally {
      setLoading(false)
    }
  }
  if (!table || data?.message === 'Failed to fetch data') {
    return (
      <PageTransition>
        <NotFound text='table' />
      </PageTransition>
    )
  }
  if (loading) {
    return <Loader />
  }

  return (
    <>
      {data?.data ?
        <PageTransition>
          <div className='space-y-4 font-primary text-2xl font-bold'>
            <h1>{table.label}</h1>
            <div>
              <Table>
                <TableHead data={data?.data?.[0]} />
                <TableRow data={data?.data} />
              </Table>
              {data.meta && (
                <div className='flex w-full items-center justify-between bg-bg-variant'>
                  <Button
                    size='sm'
                    disabled={!data?.meta?.previousPageUrl}
                    color={!data?.meta?.previousPageUrl ? 'default' : 'primary'}
                    onClick={() => data?.meta?.previousPageUrl && handlePrevPage(data?.meta?.currentPage - 1)}
                  >
                    <Icon name='arrow-left' /> Previous
                  </Button>
                  <div className='font-primary text-xs font-semibold text-forground-100'>
                    Total pages: <span className='font-body text-base'>{data?.meta?.lastPage}</span> | Current page:{' '}
                    <span className='font-body text-base'>{data.meta?.currentPage}</span> | Total entries: {data?.meta?.total} |
                    Entries per page: <span className='font-body text-base'>{data?.meta?.perPage}</span>
                  </div>
                  <Button
                    size='sm'
                    disabled={!data?.meta?.nextPageUrl}
                    color={!data?.meta?.nextPageUrl ? 'default' : 'primary'}
                    onClick={() => data?.meta?.nextPageUrl && handleNextPage(data?.meta?.currentPage + 1)}
                  >
                    Next
                    <Icon name='arrow-right' />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </PageTransition>
      : <Loader />}
    </>
  )
}
