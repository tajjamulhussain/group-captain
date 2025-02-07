import { useState } from 'react'
import { useDesignation } from '@src/hooks/useDesignation'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'
import { Select } from '@src/components/ui/select/Select'

const page = () => {
  const { handleUpdateDesignation, designation } = useDesignation()
  const [designationState, setDesignationState] = useState({
    name: '',
  })
  const [designationId, setDesignationID] = useState<any>({ id: '' })
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setDesignationState((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }))
  }

  const handleSubmit = (e: any) => {
    e.preventDefault()
    handleUpdateDesignation(`designations/${designationId.id}`, designationState)
  }

  const handleDesignationId = (e: any) => {
    const { value } = e.target
    const selectedDepartment = designation.find((nam) => nam.name === value)
    if (selectedDepartment) {
      setDesignationID({ id: selectedDepartment.id })
    }
  }
  console.log('designation state', designationState, 'designantion id ', designationId)
  return (
    <form className='grid grid-cols-12 gap-3' onSubmit={handleSubmit}>
      <div className='col-span-12 sm:col-span-12'>
        <Select
          label='Department'
          name='id'
          value={designation.find((desig) => desig.name === designationId.id)?.name}
          options={designation}
          handleChange={(e) => handleDesignationId(e)}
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
          value={designationState?.name}
          placeholder='Name'
          required={true}
          onChange={handleChange}
        />
      </div>
      <div className='col-span-12 mx-auto w-full sm:max-w-[50%] md:max-w-[40%] lg:max-w-[30%]'>
        <Button className='text-sm' fullWidth shadow='sm' type='submit' size='xs'>
          Update Designation
        </Button>
      </div>
    </form>
  )
}

export default page
