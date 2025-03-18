import { useAuth } from '@src/hooks'
import { MsiTable } from '@src/components/msi/msiTable/MsiTable'

const page = () => {
  const { user } = useAuth()
  const MsiTableAcess =
    user?.roles[0]?.name === 'admin' ||
    user?.roles[0]?.name === 'hr' ||
    (user?.roles[0]?.name === 'manager' && user.department?.name === 'MSI')
  return (
    <>
      {MsiTableAcess && (
        <>
          =
          <MsiTable />
        </>
      )}
    </>
  )
}

export default page
