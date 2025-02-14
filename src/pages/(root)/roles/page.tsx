import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useRoles } from '@src/hooks/useRoles'
import { RolesTable } from '@src/components/roles/rolesTable/RolesTable'
import { Button } from '@src/components/ui/button'
import { hasPermission } from '@src/utils/validations/hasPermission'

export const meta = {
  roles: ['admin'],
}

const Roles = ({ permissions }: PageProps) => {
  const { fetchAllRoles } = useRoles()
  const navigate = useNavigate()

  const createRolesAccess = hasPermission(permissions, 'create:role')
  const viewRolesAccess = hasPermission(permissions, 'view:role')
  const updateRolesAccess = hasPermission(permissions, ' update:role')
  const deleteRolesAccess = hasPermission(permissions, 'delete:role')

  useEffect(() => {
    fetchAllRoles(`roles`)
  }, [])

  return (
    <div className='space-y-4'>
      <div className='flex justify-between'>
        {createRolesAccess && (
          <Button className='text-sm' onClick={() => navigate('create')} shadow='sm' size='xs'>
            Create role
          </Button>
        )}
        {updateRolesAccess && (
          <Button className='text-sm' onClick={() => navigate('update')} shadow='sm' size='xs'>
            Update role
          </Button>
        )}
        {deleteRolesAccess && (
          <Button className='text-sm' onClick={() => navigate('delete')} shadow='sm' size='xs'>
            Delete role
          </Button>
        )}
      </div>
      {viewRolesAccess && <RolesTable />}
    </div>
  )
}

export default Roles
