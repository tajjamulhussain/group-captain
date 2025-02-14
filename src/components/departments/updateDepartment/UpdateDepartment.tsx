import { useEffect, useState } from 'react'
import { useDepartments } from '@src/hooks/useDepartments'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'
import { Select } from '@src/components/ui/select/Select'

export const UpdateDepartment = () => {
  const { handleUpdateDepartment, departments, singleDepartment, fetchDepartments, fetchAllDepartments } = useDepartments()
  const [departmentState, setDepartmentState] = useState({
    name: '',
    description: '',
  })
  const [departmentId, setDepartmentId] = useState<{ id: string | number }>({ id: '' })

  useEffect(() => {
    fetchAllDepartments('departments')
  }, [])

  useEffect(() => {
    if (departmentId.id) {
      fetchDepartments(`departments/${departmentId.id}`)
    }
  }, [departmentId.id])

  useEffect(() => {
    if (departmentId.id && singleDepartment) {
      setDepartmentState({
        name: singleDepartment.name || '',
        description: singleDepartment.description || '',
      })
    }
  }, [departmentId.id, singleDepartment])

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setDepartmentState((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }))
  }

  const handleDepartmentId = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { value } = e.target
    const selectedDepartment = departments.find((department) => department.name === value)
    if (selectedDepartment) {
      setDepartmentId({ id: selectedDepartment.id })
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    await handleUpdateDepartment(`departments/${departmentId.id}`, departmentState)
    await fetchAllDepartments('departments')
    setDepartmentState({ name: '', description: '' })
    setDepartmentId({ id: '' })
  }

  return (
    <form className='grid grid-cols-12 gap-3' onSubmit={handleSubmit}>
      <div className='col-span-12 text-center font-primary font-semibold'>Update Department</div>
      <div className='col-span-12 sm:col-span-12'>
        <Select
          label='Department'
          name='id'
          value={singleDepartment?.name}
          options={departments}
          handleChange={(e) => handleDepartmentId(e)}
          required={true}
          selectText='Select Department'
        />
      </div>
      <div className='col-span-12 sm:col-span-12'>
        <Input
          id='name'
          name='name'
          type='text'
          label='Name'
          value={departmentState.name}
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
          value={departmentState.description}
          placeholder='Description'
          required={true}
          onChange={handleChange}
        />
      </div>
      <div className='col-span-12 mx-auto w-full sm:max-w-[50%] md:max-w-[40%] lg:max-w-[30%]'>
        <Button className='text-sm' fullWidth shadow='sm' type='submit' size='xs'>
          Update Department
        </Button>
      </div>
    </form>
  )
}
