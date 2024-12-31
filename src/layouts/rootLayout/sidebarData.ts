import { type MainRoutes, generateRoutes } from '@src/layouts/rootLayout/generateRoutes'

const tables: string[] = ['Dashboard']
// const usersTables: string[] = ['Dashboard', 'Users']

export const sidebarData: MainRoutes[] = generateRoutes(tables)
// export const sidebarDataUsers: MainRoutes[] = generateRoutes(usersTables)
