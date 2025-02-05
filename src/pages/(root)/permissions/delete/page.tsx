import { useState } from 'react'
import { usePermission } from '@src/hooks/usePermission'
import { Button } from '@src/components/ui/button'
import { Select } from '@src/components/ui/select/Select'

const page = () => {
  const { permissions, handleDeletePermission, fetchAllPermissions } = usePermission()
  const [permissionId, setPersmissionId] = useState<any>({ id: '' })

  const handleDepartmentId = (e: any) => {
    const { value } = e.target
    const idd = permissions.find((nam) => nam.name === value)?.id
    setPersmissionId({ id: idd })
  }

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    await handleDeletePermission(`permissions/${permissionId.id}`)
    await fetchAllPermissions('permissions')
  }

  return (
    <>
      <div className='grid grid-cols-12 gap-3'>
        <div className='col-span-12 sm:col-span-12'>
          <Select
            label='Permission'
            name='id'
            value={permissions.find((ro) => ro.id === permissionId)?.name}
            options={permissions}
            handleChange={(e) => handleDepartmentId(e)}
            required={true}
            selectText='Select Permission'
          />
        </div>
        <div className='col-span-12 mx-auto w-full sm:max-w-[50%] md:max-w-[40%] lg:max-w-[30%]'>
          <Button className='text-sm' fullWidth shadow='sm' onClick={handleSubmit} size='xs'>
            Delete Permission
          </Button>
        </div>
      </div>
    </>
  )
}

export default page
