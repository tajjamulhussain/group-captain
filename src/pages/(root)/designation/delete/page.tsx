import { useState } from 'react'
import { useDesignation } from '@src/hooks/useDesignation'
import { Button } from '@src/components/ui/button'
import { Select } from '@src/components/ui/select/Select'

const page = () => {
  const { handleDeleteDesignation, designation } = useDesignation()

  const [designationId, setDesignationID] = useState<any>({ id: '' })

  const handleSubmit = (e: any) => {
    e.preventDefault()
    handleDeleteDesignation(`designations/${designationId.id}`)
  }

  const handleDesignationId = (e: any) => {
    const { value } = e.target
    const selectedDepartment = designation.find((nam) => nam.name === value)
    if (selectedDepartment) {
      setDesignationID({ id: selectedDepartment.id })
    }
  }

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

      <div className='col-span-12 mx-auto w-full sm:max-w-[50%] md:max-w-[40%] lg:max-w-[30%]'>
        <Button className='text-sm' fullWidth shadow='sm' type='submit' size='xs'>
          Delete Designation
        </Button>
      </div>
    </form>
  )
}

export default page
