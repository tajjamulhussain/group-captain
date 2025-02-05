import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDepartments } from '@src/hooks/useDepartments'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'

export const CreateDepartment = () => {
  const { createDepartment } = useDepartments()
  const [departmentState, setDepartmentState] = useState({
    name: '',
    description: '',
  })

  const navigate = useNavigate()

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setDepartmentState((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    await createDepartment('departments/create', departmentState)
    await navigate('/departments')
  }

  return (
    <form className='grid grid-cols-12 gap-3' onSubmit={handleSubmit}>
      <div className='col-span-12 text-center font-primary font-semibold'>Create Department</div>
      <div className='col-span-12 sm:col-span-12'>
        <Input
          id='name'
          name='name'
          type='text'
          label='Name'
          value={departmentState?.name}
          placeholder='Name'
          required={true}
          onChange={handleChange}
        />
      </div>
      <div className='col-span-12 sm:col-span-12'>
        <Input
          id='description'
          name='description'
          type='text'
          label='Description'
          value={departmentState?.description}
          placeholder='Description'
          required={true}
          onChange={handleChange}
        />
      </div>
      <div className='col-span-12 mx-auto w-full sm:max-w-[50%] md:max-w-[40%] lg:max-w-[30%]'>
        <Button className='text-sm' fullWidth shadow='sm' type='submit' size='xs'>
          Create Department
        </Button>
      </div>
    </form>
  )
}
