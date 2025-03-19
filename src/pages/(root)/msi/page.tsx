import { useAuth } from '@src/hooks'
// import { useCheckin } from '@src/hooks/useCheckin'
import { MsiTable } from '@src/components/msi/msiTable/MsiTable'

const page = () => {
  const { user } = useAuth()
  // const { fetchAllRecord } = useCheckin()

  const MsiTableAcess =
    user?.roles[0]?.name === 'admin' ||
    user?.roles[0]?.name === 'hr' ||
    (user?.roles[0]?.name === 'manager' && user.department?.name === 'MSI')

  return (
    <>
      {MsiTableAcess && (
        <>
          <MsiTable />
        </>
      )}
    </>
  )
}

export default page
