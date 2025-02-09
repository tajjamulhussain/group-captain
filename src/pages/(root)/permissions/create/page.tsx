import { useState } from 'react'
import { usePermission } from '@src/hooks/usePermission'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'
import { Select } from '@src/components/ui/select/Select'

const page = () => {
  const { createPermission } = usePermission()
  const [permissionState, setPermissionState] = useState({
    type: '',
    name: '',
  })

  const permissionType = [
    { id: 1, name: 'private' },
    { id: 2, name: 'public' },
  ]

  const handlePermission = (e: React.ChangeEvent<HTMLSelectElement> | React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setPermissionState((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    await createPermission('permissions', permissionState)
    setPermissionState({ type: '', name: '' })
  }

  return (
    <form className='grid grid-cols-12 gap-4' onSubmit={handleSubmit}>
      <div className='col-span-12 sm:col-span-12'>
        <Select
          label='Type'
          name='type'
          value={permissionState.type}
          options={permissionType}
          handleChange={handlePermission}
          required={true}
          selectText='Select Persmission Type'
        />
      </div>
      <div className='col-span-12 sm:col-span-12'>
        <Input
          id='name'
          name='name'
          type='text'
          label='Name'
          value={permissionState?.name}
          placeholder='Name'
          required={true}
          onChange={handlePermission}
        />
      </div>
      <div className='col-span-12 mx-auto w-full sm:max-w-[50%] md:max-w-[40%] lg:max-w-[30%]'>
        <Button className='text-sm' fullWidth shadow='sm' type='submit' size='xs'>
          Create Permission
        </Button>
      </div>
    </form>
  )
}

export default page
