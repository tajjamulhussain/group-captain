import { useEffect, useState } from 'react'
import { useDesignation } from '@src/hooks/useDesignation'
import { Button } from '@src/components/ui/button'
import { Select } from '@src/components/ui/select/Select'

const page = () => {
  const { handleDeleteDesignation, designations, fetchAllDesignation } = useDesignation()

  const [designationId, setDesignationID] = useState<{ id: string | number }>({ id: '' })

  useEffect(() => {
    fetchAllDesignation(`designations`)
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    await handleDeleteDesignation(`designations/${designationId.id}`)
    await fetchAllDesignation(`designations`)
  }

  const handleDesignationId = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { value } = e.target
    const selectedDepartment = designations.find((designation) => designation.name === value)
    if (selectedDepartment) {
      setDesignationID({ id: selectedDepartment.id })
    }
  }

  return (
    <form className='grid grid-cols-12 gap-3' onSubmit={handleSubmit}>
      <div className='col-span-12 sm:col-span-12'>
        <Select
          label='Designation'
          name='id'
          value={designations.find((desig) => desig.id === designationId.id)?.name ?? ''}
          options={designations}
          handleChange={(e) => handleDesignationId(e)}
          required={true}
          selectText='Select Designation'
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
