import { useDesignation } from '@src/hooks/useDesignation'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const DesignationTable = () => {
  const { designations } = useDesignation()

  const tableHeadData: any = {
    // id: 0,
    Name: '',
  }
  const departmentData = designations?.map(({ id, name }) => {
    return {
      id,
      name,
    }
  })
  return (
    <div className='space-y-5 px-2 md:px-0'>
      <div className='text-center font-primary font-bold'>Designations</div>
      <Table>
        <TableHead data={tableHeadData} />
        <TableRow data={departmentData} searchQuery={''} idColumn={true}></TableRow>
      </Table>
    </div>
  )
}
