import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDesignation } from '@src/hooks/useDesignation'
import { DesignationTable } from '@src/components/designation/designationTable/DesignationTable'
import { Button } from '@src/components/ui/button'
import { hasPermission } from '@src/utils/validations/hasPermission'

export const meta = {
  roles: ['admin'],
}

const Designation = ({ permissions }: PageProps) => {
  const navigate = useNavigate()
  const { fetchAllDesignation } = useDesignation()

  useEffect(() => {
    fetchAllDesignation('designations')
  }, [])

  const createDesignationAccess = hasPermission(permissions, 'create:permission')
  const viewDesignationAccess = hasPermission(permissions, 'view:permission')
  const updateDesignationAccess = hasPermission(permissions, ' update:permission')
  const deleteDesignationAccess = hasPermission(permissions, 'delete:permission')

  return (
    <>
      <div className='flex flex-wrap justify-center gap-2 sm:justify-between'>
        {createDesignationAccess && (
          <Button className='text-xs sm:text-sm' onClick={() => navigate('create')} shadow='sm' size='xs'>
            Create Designation
          </Button>
        )}
        {updateDesignationAccess && (
          <Button className='text-xs sm:text-sm' onClick={() => navigate('update')} shadow='sm' size='xs'>
            Update Designation
          </Button>
        )}
        {deleteDesignationAccess && (
          <Button className='text-xs sm:text-sm' onClick={() => navigate('delete')} shadow='sm' size='xs'>
            Delete Designation
          </Button>
        )}
      </div>
      {viewDesignationAccess && <DesignationTable />}
    </>
  )
}

export default Designation
