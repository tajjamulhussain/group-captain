import { useNavigate } from 'react-router-dom'
import { DesignationTable } from '@src/components/designation/designationTable/DesignationTable'
import { Button } from '@src/components/ui/button'
import { hasPermission } from '@src/utils/validations/hasPermission'

export const meta = {
  roles: ['admin'],
}

const Designation = ({ permissions }: PageProps) => {
  const navigate = useNavigate()
  console.log('peeerrmission', permissions)

  const createDesignationAccess = hasPermission(permissions, 'create:permission')
  const viewDesignationAccess = hasPermission(permissions, 'view:permission')
  const updateDesignationAccess = hasPermission(permissions, ' update:permission')
  const deleteDesignationAccess = hasPermission(permissions, 'delete:permission')

  return (
    <>
      <div>
        <Button className='text-sm' onClick={() => navigate('create')} shadow='sm' size='xs'>
          Create Designation
        </Button>
      </div>
      <DesignationTable />
    </>
  )
}

export default Designation
