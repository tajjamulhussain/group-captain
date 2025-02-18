import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useRoles } from '@src/hooks/useRoles'
import { Button } from '@src/components/ui/button'
import { Select } from '@src/components/ui/select/Select'

export const DeleteRoles = () => {
  const { handleDeleteRoles, roles, fetchAllRoles } = useRoles()
  const [roleId, setRoleId] = useState<{ id: string | number }>({
    id: '',
  })

  const navigate = useNavigate()

  useEffect(() => {
    fetchAllRoles(`roles`)
  }, [])

  const handleRoleId = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const { value } = event.target
    const idd = roles.find((role) => role.name === value)?.id
    if (idd) {
      setRoleId({ id: idd })
    }
  }

  const handleDeleteRole = async () => {
    await handleDeleteRoles(`roles/${roleId.id}`)
    await fetchAllRoles('roles')
    await setRoleId({ id: '' })
    navigate('/roles')
  }

  return (
    <div>
      <div className='text-center font-primary font-semibold'>Delete Roles</div>

      <Select
        label='Role'
        name='id'
        value={roles.find((rol) => rol.id === roleId.id)?.name ?? ''}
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
