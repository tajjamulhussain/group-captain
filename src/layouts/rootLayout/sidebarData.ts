import { type MainRoutes, generateRoutes } from '@src/layouts/rootLayout/generateRoutes'

const tables: string[] = [
  'vendors',
  'vendors_base_costs',
  'daynamic_pages',
  'cust_users',
  'cust_addresses',
  'cust_companies',
  'cust_departments',
  'custom_sku_stocked',
  'sku_grouping_master',
  'cart_orders_history_detail',
  'cart_orders_history_master',
  'Purchase_orders',
  'Purchase_orders_detail',
]

export const sidebarData: MainRoutes[] = generateRoutes(tables)
