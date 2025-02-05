import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePermission } from '@src/hooks/usePermission'
import { PermissionTable } from '@src/components/permission/permissionTable/PermissionTable'
import { Button } from '@src/components/ui/button'

const Permissions = () => {
  const { fetchAllPermissions } = usePermission()
  const navigate = useNavigate()

  useEffect(() => {
    fetchAllPermissions('permissions')
  }, [])

  return (
    <>
      <div className='flex justify-between'>
        <Button className='text-sm' onClick={() => navigate('create')} shadow='sm' size='xs'>
          Create Permission
        </Button>
        <Button className='text-sm' onClick={() => navigate('update')} shadow='sm' size='xs'>
          Update Permission
        </Button>
        <Button className='text-sm' onClick={() => navigate('delete')} shadow='sm' size='xs'>
          Delete Permission
        </Button>
      </div>
      <PermissionTable />
    </>
  )
}

export default Permissions
