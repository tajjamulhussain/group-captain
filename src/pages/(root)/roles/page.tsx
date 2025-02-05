import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useRoles } from '@src/hooks/useRoles'
import { RolesTable } from '@src/components/roles/rolesTable/RolesTable'
import { Button } from '@src/components/ui/button'

const Roles = () => {
  const { fetchAllRoles } = useRoles()
  const navigate = useNavigate()

  useEffect(() => {
    fetchAllRoles(`roles`)
  }, [])

  return (
    <div className='space-y-4'>
      <div className='flex justify-between'>
        <Button className='text-sm' onClick={() => navigate('create')} shadow='sm' size='xs'>
          Create role
        </Button>
        <Button className='text-sm' onClick={() => navigate('update')} shadow='sm' size='xs'>
          Update role
        </Button>
        <Button className='text-sm' onClick={() => navigate('delete')} shadow='sm' size='xs'>
          Delete role
        </Button>
      </div>
      <RolesTable />
    </div>
  )
}

export default Roles
