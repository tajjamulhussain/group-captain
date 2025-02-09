import { useState } from 'react'
import { useDesignation } from '@src/hooks/useDesignation'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'

const page = () => {
  const { createDesignation } = useDesignation()

  const [designationState, setDesignationState] = useState({
    name: '',
  })

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setDesignationState((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    await createDesignation('designations', designationState)
    setDesignationState({ name: '' })
  }
  return (
    <form className='grid grid-cols-12 gap-3' onSubmit={handleSubmit}>
      <div className='col-span-12 sm:col-span-12'>
        <Input
          id='name'
          name='name'
          type='text'
          label='Designation Name'
          value={designationState?.name}
          placeholder='Name'
          required={true}
          onChange={handleChange}
        />
      </div>
      <div className='col-span-12 mx-auto w-full sm:max-w-[50%] md:max-w-[40%] lg:max-w-[30%]'>
        <Button className='text-sm' fullWidth shadow='sm' type='submit' size='xs'>
          Create Designation
        </Button>
      </div>
    </form>
  )
}

export default page
