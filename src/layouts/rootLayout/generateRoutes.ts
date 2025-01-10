import dynamicIconImports from 'lucide-react/dynamicIconImports'

export interface MainRoutes {
  id: number
  label: string
  path: string
  icon: keyof typeof dynamicIconImports
  route: string
}

export const generateRoutes = (routes: string[]): MainRoutes[] => {
  return routes.map((route: string, index: number) => {
    const id: number = index + 1
    const label: string = route
      .replace(/_/g, ' ')
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
    const path: string = index === 0 ? '/' : `/${route.replace(/_/g, '-').toLocaleLowerCase()}`
    return {
      id,
      label,
      path,
      icon: 'database',
      route,
    }
  })
}
