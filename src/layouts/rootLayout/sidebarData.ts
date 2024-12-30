import { type MainRoutes, generateRoutes } from '@src/layouts/rootLayout/generateRoutes'

const tables: string[] = ['Dashboard', 'Admin', 'Users']
// const filteredTables = tables.filter((table) => table === 'Users')
export const sidebarData: MainRoutes[] = generateRoutes(tables)
