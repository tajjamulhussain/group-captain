import { useEffect, useState } from 'react'
import { getRecordsApi } from '@src/api/endpoints'
import * as XLSX from 'xlsx'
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
  const [fields, setFields] = useState<string[]>([])
  const [searchField, setSearchField] = useState<string>('')
  const [searchQuery, setSearchQuery] = useState<string>('')

  const normalizedPagename = pagename ? `/${pagename}`.toLowerCase() : ''

  const table = sidebarData.find((item) =>
    pagename === '/' ? item.path === pagename : item.path.toLowerCase() === normalizedPagename,
  )

  useEffect(() => {
    if (table) {
      const fetchData = async () => {
        setLoading(true)
        try {
          const res: any = await getRecordsApi(`/records/${table?.table}`, { page: 1, perPage: 20 })
          if (res.code === 200) {
            setData({ message: res.message, data: res.result.data, meta: res.result.meta })

            const fieldsFromData = Object.keys(res.result.data?.[0] || {})
            setFields(fieldsFromData.map((field) => field))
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

  //search from full table
  const handleSearch = async () => {
    if (!searchField || !searchQuery) {
      alert('Please select a field and enter a search query.')
      return
    }

    try {
      const res: any = await getRecordsApi(`/search/${table?.table}?search_field=${searchField}&search_value=${searchQuery}`)
      if (res.code === 200) {
        setData({
          message: res.message || 'Search successful!',
          data: res.result,
          meta: undefined,
        })
      } else {
        console.error('Search failed:', res.message)
      }
    } catch (error) {
      console.error('Error during search:', error)
    }
  }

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

  const exportAllDataToExcel = async () => {
    let allData: any[] = []
    let page = 1

    while (true) {
      const res: any = await getRecordsApi(`/records/${table?.table}`, { page, perPage: 100 })
      if (res.code === 200) {
        allData = allData.concat(res.result.data)
        if (!res.result.meta.nextPageUrl) break
        page += 1
      } else {
        console.error('Failed to fetch data:', res)
        break
      }
    }

    const workbook = XLSX.utils.book_new()
    const worksheet = XLSX.utils.json_to_sheet(allData)

    XLSX.utils.book_append_sheet(workbook, worksheet, 'Full Table Data')
    XLSX.writeFile(workbook, 'full_table_data.xlsx')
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
            <div className='flex justify-between'>
              <h1>{table.label}</h1>
              <Button onClick={exportAllDataToExcel}>Export Full Table to Excel</Button>
            </div>
            <div className='flex gap-5 py-5'>
              <select
                value={searchField}
                onChange={(e) => setSearchField(e.target.value)}
                className='block rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-blue-500'
              >
                <option value=''>Select Field</option>
                {fields.map((field, idx) => (
                  <option key={idx} value={field}>
                    {field}
                  </option>
                ))}
              </select>
              <div className='relative'>
                <div className='pointer-events-none absolute left-2.5 top-3 flex items-center'>
                  <Icon name='search' className='h-4 w-4 text-gray-500' />
                </div>
                <input
                  type='search'
                  id='default-search'
                  placeholder='Search...'
                  value={searchQuery}
                  disabled={!searchField}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className='block rounded-lg border border-gray-300 px-4 py-2.5 ps-10 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-blue-500'
                  required
                />
              </div>
              <Button onClick={handleSearch}>Search</Button>
            </div>
          </div>
          {data && (
            <>
              <Table>
                <TableHead data={data.data?.[0]} />
                <TableRow data={data.data || []} searchQuery={searchQuery} />
              </Table>
              <div className='flex w-full items-center justify-between bg-bg-variant'>
                {/* Pagination */}
                <Button
                  size='sm'
                  disabled={!data?.meta?.previousPageUrl}
                  color={!data?.meta?.previousPageUrl ? 'default' : 'primary'}
                  onClick={() => data?.meta?.previousPageUrl && handlePrevPage(data.meta.currentPage - 1)}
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
                  onClick={() => data?.meta?.nextPageUrl && handleNextPage(data.meta.currentPage + 1)}
                >
                  Next
                  <Icon name='arrow-right' />
                </Button>
              </div>
            </>
          )}
        </PageTransition>
      : <Loader />}
    </>
  )
}
