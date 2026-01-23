import { useEffect, useState } from 'react'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'
import { getRecordsApi, createRecordApi, deleteRecordApi } from '@src/api/endpoints'
import { toast } from 'react-toastify'
import { Loader2 } from 'lucide-react'
import { useAuth } from '@src/hooks'

export const meta = {
  roles: ['admin', 'manager', 'msi'],
}

export default function SettingsPage() {
  const { user } = useAuth()
  
  // Check if user is admin, MSI manager, or msi role
  const isAdmin = user?.roles.some((role) => role.name === 'admin')
  const isMSIManager = user?.roles.some((role) => role.name === 'manager') && 
    user?.department && 
    (typeof user.department === 'object' && user.department !== null && 'name' in user.department
      ? user.department.name === 'MSI'
      : false)
  const isMSIRole = user?.roles.some((role) => role.name === 'msi')
  
  // Only allow admin, MSI manager, or msi role
  if (!isAdmin && !isMSIManager && !isMSIRole) {
    return (
      <div className='flex min-h-screen items-center justify-center bg-slate-100'>
        <div className='text-center'>
          <h1 className='text-2xl font-semibold text-slate-900'>Access Denied</h1>
          <p className='mt-2 text-sm text-slate-600'>You do not have permission to access this page.</p>
        </div>
      </div>
    )
  }
  const [allowedIPs, setAllowedIPs] = useState<string[]>([])
  const [newIP, setNewIP] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isAdding, setIsAdding] = useState(false)
  const [deletingIPs, setDeletingIPs] = useState<Set<string>>(new Set())

  useEffect(() => {
    fetchAllowedIPs()
  }, [])

  const fetchAllowedIPs = async () => {
    setIsLoading(true)
    try {
      const res: any = await getRecordsApi('settings/allowed-ips')
      if (res.code === 200 && res.data) {
        setAllowedIPs(res.data)
      }
    } catch (error: any) {
      toast.error(error?.message || 'Failed to fetch allowed IPs')
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddIP = async () => {
    if (!newIP.trim()) {
      toast.warning('Please enter an IP address')
      return
    }

    // Validate IP format
    const ipRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/
    if (!ipRegex.test(newIP.trim())) {
      toast.error('Invalid IP address format')
      return
    }

    const trimmedIP = newIP.trim()

    if (allowedIPs.includes(trimmedIP)) {
      toast.warning('This IP address already exists')
      return
    }

    // Optimistic update - add to UI immediately
    const previousIPs = [...allowedIPs]
    setAllowedIPs([...allowedIPs, trimmedIP])
    setNewIP('')

    setIsAdding(true)
    try {
      const res: any = await createRecordApi('settings/allowed-ips', { ip: trimmedIP })
      if (res.code === 200) {
        toast.success(res.message || 'IP address added successfully')
        // Update with server response to ensure consistency
        if (res.data && Array.isArray(res.data)) {
          setAllowedIPs(res.data)
        }
      } else {
        // Revert on error
        setAllowedIPs(previousIPs)
        toast.error(res.message || 'Failed to add IP address')
      }
    } catch (error: any) {
      console.error('Add IP error:', error)
      // Revert on error
      setAllowedIPs(previousIPs)
      const errorMessage = error?.message || error?.error || error?.response?.data?.message || 'Failed to add IP address'
      toast.error(errorMessage)
    } finally {
      setIsAdding(false)
    }
  }

  const handleDeleteIP = async (ip: string) => {
    if (!confirm(`Are you sure you want to delete IP address: ${ip}?`)) {
      return
    }

    // Optimistic update - remove from UI immediately
    const previousIPs = [...allowedIPs]
    setAllowedIPs(allowedIPs.filter((ipAddr) => ipAddr !== ip))
    setDeletingIPs((prev) => new Set(prev).add(ip))

    try {
      const res: any = await deleteRecordApi(`settings/allowed-ips/${encodeURIComponent(ip)}`)
      if (res.code === 200) {
        toast.success(res.message || 'IP address deleted successfully')
        // Update with server response to ensure consistency
        if (res.data && Array.isArray(res.data)) {
          setAllowedIPs(res.data)
        }
      } else {
        // Revert on error
        setAllowedIPs(previousIPs)
        toast.error(res.message || 'Failed to delete IP address')
      }
    } catch (error: any) {
      // Revert on error
      setAllowedIPs(previousIPs)
      const errorMessage = error?.message || error?.error || error?.response?.data?.message || 'Failed to delete IP address'
      toast.error(errorMessage)
    } finally {
      setDeletingIPs((prev) => {
        const newSet = new Set(prev)
        newSet.delete(ip)
        return newSet
      })
    }
  }

  return (
    <div className='min-h-screen bg-slate-100 p-6'>
      <div className='mx-auto max-w-4xl'>
        <div className='mb-6'>
          <h1 className='text-2xl font-semibold text-slate-900'>Settings</h1>
          <p className='mt-1 text-sm text-slate-600'>Manage allowed IP addresses for login access</p>
        </div>

        <div className='rounded-2xl border border-slate-200/70 bg-white/85 shadow-sm backdrop-blur'>
          <div className='border-b border-slate-200/70 p-6'>
            <h2 className='text-lg font-semibold text-slate-900'>IP Address Management</h2>
            <p className='mt-1 text-sm text-slate-600'>
              Add or remove IP addresses that are allowed to access the system. Users with IP restriction enabled can only login from these IPs.
            </p>
          </div>

          <div className='p-6'>
            {/* Add IP Form */}
            <div className='mb-6 flex gap-3'>
              <div className='flex-1'>
                <Input
                  id='new-ip-input'
                  name='newIP'
                  type='text'
                  placeholder='Enter IP address (e.g., 192.168.1.1)'
                  value={newIP}
                  onChange={(e) => setNewIP(e.target.value)}
                />
              </div>
              <Button
                onClick={handleAddIP}
                disabled={isAdding || !newIP.trim()}
                icon={isAdding ? 'loader' : 'plus'}
              >
                {isAdding ? 'Adding...' : 'Add IP'}
              </Button>
            </div>

            {/* IPs List */}
            {isLoading ? (
              <div className='flex items-center justify-center py-12'>
                <Loader2 className='h-6 w-6 animate-spin text-slate-400' />
              </div>
            ) : allowedIPs.length === 0 ? (
              <div className='rounded-lg border border-slate-200 bg-slate-50 p-8 text-center'>
                <p className='text-sm text-slate-600'>No IP addresses configured</p>
              </div>
            ) : (
              <div className='space-y-2'>
                {allowedIPs.map((ip) => (
                  <div
                    key={ip}
                    className='flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-4 transition-colors hover:bg-slate-100'
                  >
                    <span className='font-mono text-sm text-slate-900'>{ip}</span>
                    <Button
                      size='xs'
                      variant='outline'
                      onClick={() => handleDeleteIP(ip)}
                      disabled={deletingIPs.has(ip)}
                      icon={deletingIPs.has(ip) ? 'loader' : 'trash-2'}
                      className='text-red-600 hover:text-red-700 hover:bg-red-50'
                    >
                      {deletingIPs.has(ip) ? 'Deleting...' : 'Delete'}
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

