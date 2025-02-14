import { useEffect, useState } from 'react'
import { usePermission } from '@src/hooks/usePermission'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'
import { Select } from '@src/components/ui/select/Select'

const Page = () => {
  const { handleUpdatePermission, permissions, fetchAllPermissions, fetchPermission, permissionById } = usePermission()

  const [permissionState, setPermissionState] = useState({
    type: '',
    name: '',
  })
  const [permissionId, setPermissionId] = useState<string | number>('')

  const permissionType = [
    { id: 1, name: 'private' },
    { id: 2, name: 'public' },
  ]

  useEffect(() => {
    fetchAllPermissions('permissions')
  }, [])

  useEffect(() => {
    if (permissionById && permissionId) {
      setPermissionState({
        type: permissionById.type || '',
        name: permissionById.name || '',
      })
    } else {
      setPermissionState({ type: '', name: '' })
    }
  }, [permissionById, permissionId])

  const handleDepartmentId = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { value } = e.target
    const selectedPermission = permissions.find((perm) => perm.name === value)
    if (selectedPermission) {
      fetchPermission(`permissions/${selectedPermission.id}`)
      setPermissionId(selectedPermission.id)
    } else {
      setPermissionId('')
    }
  }

  const handlePermission = (e: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target
    setPermissionState((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!permissionId) return
    await handleUpdatePermission(`permissions/${permissionId}`, permissionState)
    await fetchAllPermissions('permissions')
    setPermissionState({ type: '', name: '' })
    setPermissionId('')
  }

  return (
    <form className='grid grid-cols-12 gap-4' onSubmit={handleSubmit}>
      <div className='col-span-12 sm:col-span-12'>
        <Select
          label='Permission'
          name='id'
          value={permissions.find((perm) => perm.id === permissionId)?.name ?? ''}
          options={permissions}
          handleChange={handleDepartmentId}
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
          selectText='Select Permission Type'
        />
      </div>
      <div className='col-span-12 sm:col-span-12'>
        <Input
          id='name'
          name='name'
          type='text'
          label='Name'
          value={permissionState.name}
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

export default Page
