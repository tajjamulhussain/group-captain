import { Icon } from '@src/components/ui/button'

export interface MainRoutes {
  id: number
  label: string
  path: string
  icon: Icon
  route: string
}

export interface Page {
  page: string
  icon: Icon
  path: string
}

export const generateRoutes = (routes: any): MainRoutes[] => {
  return routes.map((route: any, index: number) => {
    const id: number = index + 1
    const routePage: string = route.page || ''

    const label: string = routePage
      .replace(/_/g, ' ')
      .split(' ')
      .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')

    const path: string = index === 0 ? '/' : `/${routePage.replace(/_/g, '-').toLowerCase()}`

    return {
      id,
      label,
      path,
      icon: route.icon as Icon,
      route: routePage,
    }
  })
}
