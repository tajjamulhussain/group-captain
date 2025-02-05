import { useEffect, useState } from 'react'
import { usePermission } from '@src/hooks/usePermission'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'
import { Select } from '@src/components/ui/select/Select'

const page = () => {
  const { handleUpdatePermission, permissions, fetchAllPermissions, fetchPermission, permissionById } = usePermission()

  const [permissionState, setPermissionState] = useState({
    type: permissionById?.type ?? '',
    name: permissionById?.name ?? '',
  })
  const [permissionId, setPersmissionId] = useState<any>({ id: '' })

  const permissionType = [
    { id: 1, name: 'private' },
    { id: 2, name: 'public' },
  ]
  useEffect(() => {
    fetchAllPermissions('permissions')
  }, [])

  useEffect(() => {
    if (permissionById)
      setPermissionState({
        type: permissionById?.type ?? '',
        name: permissionById?.name ?? '',
      })
  }, [permissionById])

  const handleDepartmentId = (e: any) => {
    const { value } = e.target
    const idd = permissions.find((nam) => nam.name === value)?.id
    fetchPermission(`permissions/${idd}`)
    setPersmissionId({ id: idd })
  }
  console.log('single permisiion', permissionById)
  const handlePermission = (e: any) => {
    const { name, value } = e.target
    setPermissionState((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }))
  }
  const handleSubmit = async (e: any) => {
    e.preventDefault()
    await handleUpdatePermission(`permissions/${permissionId.id}`, permissionState)
    await fetchAllPermissions('permissions')
    setPermissionState({ type: '', name: '' })
  }
  console.log('pe', permissionState)
  return (
    <form className='grid grid-cols-12 gap-4' onSubmit={handleSubmit}>
      <div className='col-span-12 sm:col-span-12'>
        <Select
          label='Permission'
          name='id'
          value={permissions.find((permision) => permision.id === permissionId)?.name}
          options={permissions}
          handleChange={(e) => handleDepartmentId(e)}
          required={true}
          selectText='Select Permission to change'
        />
      </div>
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
          Update Permission
        </Button>
      </div>
    </form>
  )
}

export default page
