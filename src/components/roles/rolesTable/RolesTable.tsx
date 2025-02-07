import { useRoles } from '@src/hooks/useRoles'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const RolesTable = () => {
  const { roles } = useRoles()
  const tableHeadData: any = {
    Id: 0,
    Name: 0,
  }
  const rolesData = roles?.map(({ id, name }) => {
    return {
      id,
      name,
    }
  })
  console.log('rolesData >>>>>', rolesData)
  return (
    <>
      <div className='text-center font-primary font-bold'>Roles</div>
      <Table>
        <TableHead data={tableHeadData} />
        <TableRow data={rolesData} searchQuery={''} idColumn={true}></TableRow>
      </Table>
    </>
  )
}
