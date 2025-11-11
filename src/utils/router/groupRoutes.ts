import { normalizePath } from '@src/utils/router'

export const groupRoutes = (pages: Pages): Route[] => {
  const routes: Route[] = []

  Object.keys(pages).forEach((key) => {
    const path = normalizePath(key)
    const segments = path.split('/')
    const meta = pages[key]?.meta || {}
    const roles = meta.roles || []
    let currentPath = ''

    segments.forEach((segment) => {
      if (!segment || (segment.startsWith('(') && segment.endsWith(')'))) {
        return
      }
      currentPath += `/${segment}`
    })
    if (!key.endsWith('layout.tsx') && pages[key].default) {
      routes.push({
        path: currentPath,
        element: pages[key].default,
        layout: segments[1],
        roles: roles,
      })
    }
  })

  return routes
}
