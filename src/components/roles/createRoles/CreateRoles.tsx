import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useRoles } from '@src/hooks/useRoles'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'
import { Select } from '@src/components/ui/select/Select'

export const CreateRoles = () => {
  const { createRoles } = useRoles()
  const [roleState, setRoleState] = useState({
    name: '',
    status: 'active',
  })

  const navigate = useNavigate()

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target
    setRoleState((prevState) => ({
      ...prevState,
      [name]: value,
    }))
  }

  const statusData = [
    { id: 1, name: 'active' },
    { id: 2, name: 'Inactive' },
  ]

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    await createRoles('roles', roleState)
    await navigate('/roles')
  }

  return (
    <form onSubmit={handleSubmit} className='space-y-3'>
      <div className='text-center font-primary font-semibold'>Create Roles</div>
      <div className='grid grid-cols-12 gap-3'>
        <div className='col-span-12 sm:col-span-6'>
          <Input
            id='name'
            name='name'
            type='text'
            label='Name'
            value={roleState?.name}
            placeholder='Name'
            required={true}
            onChange={handleChange}
          />
        </div>
        <div className='col-span-12 sm:col-span-6'>
          <Select label='Status' name='status' value={roleState?.status} options={statusData} handleChange={handleChange} />
        </div>
      </div>
      <div className='col-span-12 mx-auto w-full sm:max-w-[50%] md:max-w-[40%] lg:max-w-[30%]'>
        <Button className='text-sm' fullWidth shadow='sm' type='submit' size='xs'>
          Add Role
        </Button>
      </div>
    </form>
  )
}
