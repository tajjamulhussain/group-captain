import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDepartments } from '@src/hooks/useDepartments'
import { Button } from '@src/components/ui/button'
import { Select } from '@src/components/ui/select/Select'

export const DeleteDepartment = () => {
  const { departments, handleDeleteDepartment, fetchAllDepartments } = useDepartments()
  const [departmentId, setDepartmentId] = useState<{ id: string | number }>({ id: '' })

  const navigate = useNavigate()

  const handleDepartmentId = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { value } = e.target
    const departId = departments.find((nam) => nam.name === value)?.id
    if (departId) {
      setDepartmentId({ id: departId })
    }
  }

  const handleDeleteDepartments = async () => {
    await handleDeleteDepartment(`departments/${departmentId.id}`)
    await fetchAllDepartments('departments')
    navigate('/departments')
  }

  return (
    <div>
      <div className='text-center font-primary font-semibold'>Delete Department</div>
      <Select
        label='Department'
        name='id'
        value={departments.find((department) => department.id === departmentId.id)?.name ?? ''}
        options={departments}
        handleChange={(e) => handleDepartmentId(e)}
        required={true}
        selectText='Select Department'
      />
      <div className='col-span-12 mx-auto w-full sm:max-w-[50%] md:max-w-[40%] lg:max-w-[30%]'>
        <Button className='mt-3 text-sm' fullWidth shadow='sm' onClick={handleDeleteDepartments} size='xs'>
          Delete Department
        </Button>
      </div>
    </div>
  )
}
