import { type MainRoutes, generateRoutes } from '@src/layouts/rootLayout/generateRoutes'

const tables: string[] = ['Dashboard', 'Users']

export const sidebarData: MainRoutes[] = generateRoutes(tables)
