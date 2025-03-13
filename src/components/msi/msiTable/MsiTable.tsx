import { useEffect } from 'react'
import { useMsi } from '@src/hooks/useMsi'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const MsiTable = () => {
  const { MsiRecord, fetchAllMsiRecord } = useMsi()

  useEffect(() => {
    fetchAllMsiRecord('/equipments')
  }, [])

  const tableHeadData: any = {
    // id: '',
    'Employee Id': '',
    Name: '',
    Type: '',
    Brand: '',
    ' Serial Number': '',
    Ram: '',
    Hard: '',
    Lcd: '',
    'Lcd Serial Number': '',
    'Head Phone': '',
    Mouse: '',
    Keyboard: '',
    ' Web Cam ': '',
  }

  const userMsiData = MsiRecord?.map(
    ({
      id,
      employee_id,
      type,
      brand,
      serial_number,
      ram,
      hard,
      lcd,
      lcd_serial_number,
      head_phone,
      mouse,
      keyboard,
      web_cam,
      employee,
    }) => {
      return {
        id,
        employee_id,
        name: employee?.first_name,
        type,
        brand,
        serial_number,
        ram,
        hard,
        lcd: lcd ? 'Alloted' : 'Not Alloted',
        lcd_serial_number,
        head_phone: head_phone ? 'Alloted' : 'Not Alloted',
        mouse: mouse ? 'Alloted' : 'Not Alloted',
        keyboard: keyboard ? 'Alloted' : 'Not Alloted',
        web_cam: web_cam ? 'Alloted' : 'Not Alloted',
      }
    },
  )

  return (
    <Table>
      <TableHead data={tableHeadData} />
      <TableRow data={userMsiData} searchQuery={''} idColumn={false}></TableRow>
    </Table>
  )
}
