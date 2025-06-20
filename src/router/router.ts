import React from 'react'
import { ProtectedRoute } from '@src/router/ProtectedRoutes'
import { RouteObject, createBrowserRouter } from 'react-router-dom'
import { NotFound } from '@src/components/pages/notFound/NotFound'

export const router = (routes: GroupLayoutRoute) => {
  const buildRoutes = (routes: GroupRoute[]): RouteObject[] => {
    if (!routes) return []

    return routes.map((route: GroupRoute) => {
      const { path, element, children, roles } = route
      return {
        path,
        element: React.createElement(ProtectedRoute, { roles: roles, children: React.createElement(element) }),
        children: children ? buildRoutes(children) : undefined,
      }
    })
  }

  const routesArray = routes ? buildRoutes(routes.children) : []

  const baseLayout: RouteObject[] = [
    {
      element: React.createElement(routes.element),
      children: [...routesArray, { path: '*', element: React.createElement(NotFound) }],
    },
  ]
  console.log('router')
  return createBrowserRouter(baseLayout, {
    future: {
      // v7_fetcherPersist: true,
      // v7_partialHydration: true,
      // v7_relativeSplatPath: true,
      // v7_normalizeFormMethod: true,
      // v7_skipActionErrorRevalidation: true,
    },
  })
}
