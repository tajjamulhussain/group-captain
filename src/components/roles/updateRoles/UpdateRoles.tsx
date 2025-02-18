import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useRoles } from '@src/hooks/useRoles'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'
import { Select } from '@src/components/ui/select/Select'

export const UpdateRoles = () => {
  const { handleUpdateRoles, roles, fetchAllRoles } = useRoles()

  const [roleState, setRoleState] = useState({
    name: '',
    status: 'active',
  })

  const [roleId, setRoleId] = useState<any>({
    id: '',
  })

  const navigate = useNavigate()

  useEffect(() => {
    fetchAllRoles(`roles`)
  }, [])

  const statusData = [
    { id: 1, name: 'active' },
    { id: 2, name: 'Inactive' },
  ]
  const handleChange = (event: any) => {
    const { name, value } = event.target
    setRoleState((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    await handleUpdateRoles(`departments/${roleId.id}`, roleState)
    await navigate('/roles')
  }

  const handleRoleId = (e: any) => {
    const { value } = e.target
    const idd = roles.find((nam) => nam.name === value)?.id
    setRoleId({ id: idd })
  }

  return (
    <form className='grid grid-cols-12 gap-3' onSubmit={handleSubmit}>
      <div className='col-span-12 text-center font-primary font-semibold'>Update Role</div>
      <div className='col-span-12 sm:col-span-12'>
        <Select
          label='Role'
          name='id'
          value={roles.find((ro) => ro.id === roleId)?.name}
          options={roles}
          handleChange={(e) => handleRoleId(e)}
          required={true}
          selectText='Select Role'
        />
      </div>
      <div className='col-span-12 sm:col-span-12'>
        <Select label='Status' name='status' value={roleState?.status} options={statusData} handleChange={handleChange} />
      </div>
      <div className='col-span-12 sm:col-span-12'>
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

      <div className='col-span-12 mx-auto w-full sm:max-w-[50%] md:max-w-[40%] lg:max-w-[30%]'>
        <Button className='text-sm' fullWidth shadow='sm' type='submit' size='xs'>
          Update Role
        </Button>
      </div>
    </form>
  )
}
