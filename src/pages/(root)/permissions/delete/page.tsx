import { useEffect, useState } from 'react'
import { usePermission } from '@src/hooks/usePermission'
import { Button } from '@src/components/ui/button'
import { Select } from '@src/components/ui/select/Select'

const page = () => {
  const { permissions, handleDeletePermission, fetchAllPermissions } = usePermission()
  const [permissionId, setPersmissionId] = useState<{ id: string | number }>({ id: '' })

  useEffect(() => {
    fetchAllPermissions('permissions')
  }, [])

  const handleDepartmentId = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { value } = e.target
    const id = permissions.find((nam) => nam.name === value)?.id
    if (id) {
      setPersmissionId({ id: id })
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    await handleDeletePermission(`permissions/${permissionId.id}`)
    await fetchAllPermissions('permissions')
  }

  return (
    <>
      <form onSubmit={handleSubmit} className='grid grid-cols-12 gap-3'>
        <div className='col-span-12 sm:col-span-12'>
          <Select
            label='Permission'
            name='id'
            value={permissions.find((permision) => permision.id === permissionId.id)?.name || ''}
            options={permissions}
            handleChange={(e) => handleDepartmentId(e)}
            required={true}
            selectText='Select Permission'
          />
        </div>
        <div className='col-span-12 mx-auto w-full sm:max-w-[50%] md:max-w-[40%] lg:max-w-[30%]'>
          <Button className='text-sm' fullWidth shadow='sm' type='submit' size='xs'>
            Delete Permission
          </Button>
        </div>
      </form>
    </>
  )
}

export default page
