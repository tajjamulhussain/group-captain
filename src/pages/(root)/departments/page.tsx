import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDepartments } from '@src/hooks/useDepartments'
import { DepartmentTable } from '@src/components/departments/departmentTable/DepartmentTable'
import { Button } from '@src/components/ui/button'

export default function page() {
  const navigate = useNavigate()

  const { fetchAllDepartments } = useDepartments()

  useEffect(() => {
    fetchAllDepartments('departments')
  }, [])
  return (
    <>
      <div className='space-y-5 font-primary'>
        <div className='flex justify-between'>
          <Button className='text-sm' onClick={() => navigate('create')} shadow='sm' size='xs'>
            Create Department
          </Button>
          <Button className='text-sm' onClick={() => navigate('update')} shadow='sm' size='xs'>
            Update Department
          </Button>
          <Button className='text-sm' onClick={() => navigate('delete')} shadow='sm' size='xs'>
            Delete Department
          </Button>
        </div>
        <DepartmentTable />
      </div>
    </>
  )
}
