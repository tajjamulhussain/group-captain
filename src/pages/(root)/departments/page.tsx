import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDepartments } from '@src/hooks/useDepartments'
import { DepartmentTable } from '@src/components/departments/departmentTable/DepartmentTable'
import { Button } from '@src/components/ui/button'
import { hasPermission } from '@src/utils/validations/hasPermission'

export const meta = {
  roles: ['admin', 'manger'],
}

export default function page({ permissions }: PageProps) {
  const navigate = useNavigate()

  const { fetchAllDepartments } = useDepartments()

  const createDepartmentAccess = hasPermission(permissions, 'create:department')
  const viewDepartmentAccess = hasPermission(permissions, 'view:department')
  const updateDepartmentAccess = hasPermission(permissions, 'update:department')
  const deleteDepartmentAccess = hasPermission(permissions, 'delete:department')

  useEffect(() => {
    fetchAllDepartments('departments')
  }, [])

  return (
    <>
      <div className='space-y-5 font-primary'>
        <div className='flex flex-wrap justify-center gap-1 sm:justify-between'>
          {createDepartmentAccess && (
            <Button className='text-xs sm:text-sm' onClick={() => navigate('create')} shadow='sm' size='xs'>
              Create Department
            </Button>
          )}
          {updateDepartmentAccess && (
            <Button className='text-xs sm:text-sm' onClick={() => navigate('update')} shadow='sm' size='xs'>
              Update Department
            </Button>
          )}

          {deleteDepartmentAccess && (
            <Button className='text-xs sm:text-sm' onClick={() => navigate('delete')} shadow='sm' size='xs'>
              Delete Department
            </Button>
          )}
        </div>{' '}
        {viewDepartmentAccess && <DepartmentTable />}
      </div>
    </>
  )
}
