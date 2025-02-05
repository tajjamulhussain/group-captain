import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDepartments } from '@src/hooks/useDepartments'
import { Button } from '@src/components/ui/button'
import { Select } from '@src/components/ui/select/Select'

export const DeleteDepartment = () => {
  const { departments, handleDeleteDepartment } = useDepartments()
  const [departmentId, setDepartmentId] = useState<any>({ id: '' })

  const navigate = useNavigate()

  const handleDepartmentId = (e: any) => {
    const { value } = e.target
    const idd = departments.find((nam) => nam.name === value)?.id
    setDepartmentId({ id: idd })
  }
  const handleDeleteDepartments = async () => {
    await handleDeleteDepartment(`departments/${departmentId.id}`)
    await navigate('/departments')
  }
  return (
    <div>
      <div className='text-center font-primary font-semibold'>Delete Department</div>
      <Select
        label='Department'
        name='id'
        value={departments.find((ro) => ro.id === departmentId)?.name}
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
