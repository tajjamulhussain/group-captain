import { useEffect, useState, useRef, useMemo } from 'react'
import { ArrowDown01, ArrowDown10 } from 'lucide-react'
import { useCheckin } from '@src/hooks/useCheckin'
import { useMsi } from '@src/hooks/useMsi'
import { allUsersHeadData } from '@src/components/msi/msiTable/data'
import { Search } from '@src/components/search/Search'
import { Button } from '@src/components/ui/button'
import { Sorting } from '@src/components/ui/sorting/Sorting'
import { Table, TableHead, TableRow } from '@src/components/ui/table'
import { retryRequest, isNetworkError, getErrorMessage } from '@src/utils/axios/retryHandler'
import { toast } from 'react-toastify'

export const MsiTable = () => {
  const { fetchAllMsiRecord } = useMsi()
  const { fetchAllRecord, allUsers } = useCheckin()

  const [sortOrder, setSortOrder] = useState<'asc' | 'dsc'>('asc')
  const [isInitialLoading, setIsInitialLoading] = useState(true)
  const [isSearching, setIsSearching] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const isInitialMount = useRef(true)

  const [searchParams, setSearchParams] = useState({
    text: '',
  })

  useEffect(() => {
    if (isInitialMount.current) {
      setIsInitialLoading(true)
      setError(null)
      
      const loadInitialData = async () => {
        try {
          // Use retry logic for better resilience on slow internet
          await Promise.all([
            retryRequest(
              async () => {
                await fetchAllMsiRecord('/equipments')
              },
              { maxRetries: 2, retryDelay: 1000 }
            ),
            retryRequest(
              async () => {
                await fetchAllRecord('/users')
              },
              { maxRetries: 2, retryDelay: 1000 }
            )
          ])
          setError(null)
        } catch (error: any) {
          console.error('Error loading MSI data:', error)
          const errorMessage = getErrorMessage(error)
          setError(errorMessage)
          
          // Only show toast for network errors
          if (isNetworkError(error)) {
            toast.warning('Slow internet detected. Data may take longer to load.', {
              autoClose: 3000,
            })
          }
        } finally {
          setIsInitialLoading(false)
          isInitialMount.current = false
        }
      }
      
      loadInitialData()
    }
  }, [])

  // Remove this useEffect as it's causing unnecessary re-fetches

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSearching(true)
    setError(null)
    
    try {
      if (searchParams.text.trim()) {
        await retryRequest(
          async () => {
            await fetchAllRecord(`/users/search?query=${encodeURIComponent(searchParams.text.trim())}`)
          },
          { maxRetries: 2, retryDelay: 1000 }
        )
      } else {
        await retryRequest(
          async () => {
            await fetchAllRecord('/users')
          },
          { maxRetries: 2, retryDelay: 1000 }
        )
      }
      setError(null)
    } catch (error: any) {
      console.error('Search error:', error)
      const errorMessage = getErrorMessage(error)
      setError(errorMessage)
      
      if (isNetworkError(error)) {
        toast.warning('Search is taking longer due to slow connection. Please wait...', {
          autoClose: 2000,
        })
      }
    } finally {
      setIsSearching(false)
    }
  }

  const employeeUserFilteredData = useMemo(() => {
    if (!allUsers || !Array.isArray(allUsers) || allUsers.length === 0) {
      return []
    }
    
    return allUsers.map((employee: any) => ({
      idd: employee?.id,
      employeeId: employee.employee_id,
      firstName: employee.first_name,
      lastName: employee.last_name,
      phone: employee.phone,
      email: employee.email,
      designation: employee.designation,
      department: employee.department?.name || employee.department?.[0]?.name,
      cnicNumber: employee.cnic_number,
      employeeStatus: employee.employee_status,
    }))
  }, [allUsers])

  const sortedEmployees = useMemo(() => {
    if (!employeeUserFilteredData || employeeUserFilteredData.length === 0) {
      return []
    }
    return Sorting({ sortOrder, data: employeeUserFilteredData })
  }, [employeeUserFilteredData, sortOrder])

  const toggleSortOrder = () => {
    setSortOrder((prev) => (prev === 'asc' ? 'dsc' : 'asc'))
  }

  return (
    <div className='space-y-6'>
      <div className='flex flex-col justify-between gap-3 sm:flex-row sm:items-center sm:gap-0'>
        <Button 
          className='text-sm' 
          shadow='sm' 
          size='xs' 
          onClick={toggleSortOrder}
          variant='outline'
        >
          {sortOrder === 'asc' ?
            <ArrowDown10 size={15} />
          : <ArrowDown01 size={15} />}
          Sorting
        </Button>
        <Search searchParams={searchParams} setSearchParams={setSearchParams} handleSearch={handleSearch} />
      </div>

      {(isInitialLoading || isSearching) ? (
        <div className='flex items-center justify-center rounded-2xl border border-slate-200/70 bg-white px-6 py-20'>
          <div className='flex flex-col items-center gap-4'>
            <div className='h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-slate-600'></div>
            <p className='text-sm font-medium text-slate-500'>
              {isInitialLoading ? 'Loading employees...' : isSearching ? 'Searching...' : 'Loading data...'}
            </p>
          </div>
        </div>
      ) : error ? (
        <div className='rounded-2xl border border-red-200/70 bg-red-50/50 px-6 py-12 text-center'>
          <p className='text-sm font-medium text-red-600'>Failed to load data</p>
          <p className='mt-1 text-xs text-red-500'>{error}</p>
          <Button
            className='mt-4'
            size='sm'
            onClick={async () => {
              setError(null)
              setIsInitialLoading(true)
              try {
                await Promise.all([
                  retryRequest(
                    async () => {
                      await fetchAllMsiRecord('/equipments')
                    },
                    { maxRetries: 2, retryDelay: 1000 }
                  ),
                  retryRequest(
                    async () => {
                      await fetchAllRecord('/users')
                    },
                    { maxRetries: 2, retryDelay: 1000 }
                  )
                ])
                setError(null)
              } catch (error: any) {
                const errorMessage = getErrorMessage(error)
                setError(errorMessage)
                if (isNetworkError(error)) {
                  toast.warning('Still having connection issues. Please check your internet.', {
                    autoClose: 3000,
                  })
                }
              } finally {
                setIsInitialLoading(false)
              }
            }}
          >
            Retry
          </Button>
        </div>
      ) : sortedEmployees && sortedEmployees.length > 0 ? (
        <div className='overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm'>
          <div className='overflow-x-auto'>
            <Table>
              <TableHead data={allUsersHeadData} />
              <TableRow data={sortedEmployees} searchQuery={''} idColumn={false}></TableRow>
            </Table>
          </div>
        </div>
      ) : (
        <div className='rounded-2xl border border-slate-200/70 bg-slate-50/50 px-6 py-12 text-center'>
          <p className='text-sm font-medium text-slate-500'>No employees found</p>
          <p className='mt-1 text-xs text-slate-400'>
            {allUsers && allUsers.length > 0 
              ? 'No employees match the current filters.' 
              : 'Employees will appear here once they are added to the system.'}
          </p>
          {/* Debug info - remove in production */}
          {process.env.NODE_ENV === 'development' && (
            <p className='mt-2 text-xs text-slate-300'>
              Debug: allUsers length = {allUsers?.length || 0}, sortedEmployees length = {sortedEmployees?.length || 0}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
