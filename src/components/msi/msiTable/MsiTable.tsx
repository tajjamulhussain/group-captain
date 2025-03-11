import { useEffect } from 'react'
import { useMsi } from '@src/hooks/useMsi'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const MsiTable = () => {
  const { MsiRecord, fetchAllMsiRecord } = useMsi()

  useEffect(() => {
    fetchAllMsiRecord('/equipments/api')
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
        lcd,
        lcd_serial_number,
        head_phone,
        mouse,
        keyboard: keyboard,
        web_cam,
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
