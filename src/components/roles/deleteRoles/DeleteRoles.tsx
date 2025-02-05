import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useRoles } from '@src/hooks/useRoles'
import { Button } from '@src/components/ui/button'
import { Select } from '@src/components/ui/select/Select'

export const DeleteRoles = () => {
  const { handleDeleteRoles, roles, fetchAllRoles } = useRoles()
  const [roleId, setRoleId] = useState<any>({
    id: '',
  })

  const navigate = useNavigate()

  useEffect(() => {
    fetchAllRoles(`roles`)
  }, [])

  const handleRoleId = (event: any) => {
    const { value } = event.target
    const idd = roles.find((nam) => nam.name === value)?.id
    setRoleId({ id: idd })
    console.log(idd, 'idddd')
  }

  const handleDeleteRole = async () => {
    await handleDeleteRoles(`roles/${roleId.id}`)
    await navigate('/roles')
  }
  return (
    <div>
      <div className='text-center font-primary font-semibold'>Delete Roles</div>

      <Select
        label='Role'
        name='id'
        value={roles.find((ro) => ro.id === roleId)?.name}
        options={roles}
        handleChange={(e) => handleRoleId(e)}
        required={true}
        selectText='Select Role'
      />
      <div className='mx-auto w-full sm:max-w-[50%] md:max-w-[40%] lg:max-w-[30%]'>
        <Button className='mt-3 text-sm' fullWidth shadow='sm' onClick={handleDeleteRole} size='xs'>
          Delete Role
        </Button>
      </div>
    </div>
  )
}
