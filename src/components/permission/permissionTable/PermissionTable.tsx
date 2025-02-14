import { useEffect } from 'react'
import { usePermission } from '@src/hooks/usePermission'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const PermissionTable = () => {
  const { permissions, fetchAllPermissions } = usePermission()

  useEffect(() => {
    fetchAllPermissions('permissions')
  }, [])

  const tableHeadData: any = {
    id: 0,
    'menu Id': '',
    name: '',
    type: '',
  }
  const permissionData = permissions?.map(({ id, name, menu_id, type }) => {
    return {
      id,
      menu_id,
      name,
      type,
    }
  })
  return (
    <>
      <div className='text-center font-primary font-bold'>Permissions</div>
      <div className=''>
        <Table>
          <TableHead data={tableHeadData} />
          <TableRow data={permissionData} searchQuery={''} idColumn={true}></TableRow>
        </Table>
      </div>
    </>
  )
}
