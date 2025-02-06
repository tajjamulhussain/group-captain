import { useNavigate } from 'react-router-dom'
import { PermissionTable } from '@src/components/permission/permissionTable/PermissionTable'
import { Button } from '@src/components/ui/button'
import { hasPermission } from '@src/utils/validations/hasPermission'

export const meta = {
  roles: ['admin'],
}

const Permissions = ({ permissions }: PageProps) => {
  const navigate = useNavigate()

  const createPermissionAccess = hasPermission(permissions, 'create:permission')
  const viewPermissionsAccess = hasPermission(permissions, 'view:permission')
  const updatePermissionAccess = hasPermission(permissions, ' update:permission')
  const deletePermissionAccess = hasPermission(permissions, 'delete:permission')

  return (
    <>
      <div className='flex justify-between'>
        {createPermissionAccess && (
          <Button className='text-sm' onClick={() => navigate('create')} shadow='sm' size='xs'>
            Create Permission
          </Button>
        )}
        {updatePermissionAccess && (
          <Button className='text-sm' onClick={() => navigate('update')} shadow='sm' size='xs'>
            Update Permission
          </Button>
        )}
        {deletePermissionAccess && (
          <Button className='text-sm' onClick={() => navigate('delete')} shadow='sm' size='xs'>
            Delete Permission
          </Button>
        )}
      </div>
      {viewPermissionsAccess && <PermissionTable />}
    </>
  )
}

export default Permissions
