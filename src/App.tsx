import { router } from '@src/router/router'
import { RouterProvider } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { CheckinProvider } from '@src/contexts/checkinContext/CheckinProvider'
import { SidebarProvider } from '@src/contexts/sidebarContext/SidebarProvider'
import { ThemeProvider } from '@src/contexts/themeContext'
import { useRouter } from '@src/hooks'
import { Loader } from '@src/components/ui/loader'
import { ErrorBoundary } from '@src/utils/shared/ErrorBoundary'
import '@src/assets/styles/index.css'

// Import styles
export const App = () => {
  const pagesRaw = import.meta.glob('./pages/**/!(*.test.[jt]sx)*.([jt]sx)', {
    eager: true,
  })

  const pages: Pages = Object.fromEntries(Object.entries(pagesRaw).map(([key, module]) => [key, module as PageModule]))
  const routes = useRouter(pages)
  const routerInstance = router(routes)

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <SidebarProvider>
          <CheckinProvider>
            <RouterProvider router={routerInstance} fallbackElement={<Loader />} />
            <ToastContainer />
          </CheckinProvider>
        </SidebarProvider>
      </ThemeProvider>
    </ErrorBoundary>
  )
}
