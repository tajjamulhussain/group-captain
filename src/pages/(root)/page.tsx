import '@src/index.css'
import { HomePagee } from '@src/components/homepage/HomePagee'
import { UserHomePage } from '@src/components/userHomePage/UserHomePage'

export const meta = {
  roles: ['manager', 'admin', 'employee', 'team', 'hr', 'accounts'],
}

export default function HomePage({ roles }: PageProps) {
  const dashboardAcess = roles?.name === 'admin'

  return (
    <>
      {dashboardAcess && <HomePagee />}
      {dashboardAcess === false && <UserHomePage />}
    </>
  )
}
