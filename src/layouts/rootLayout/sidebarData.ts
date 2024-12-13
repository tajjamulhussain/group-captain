import { type MainRoutes, generateRoutes } from '@src/layouts/rootLayout/generateRoutes'

const tables: string[] = [
  'vendors',
  'vendors_base_costs',
  'cust_users',
  'cust_addresses',
  'cust_companies',
  'cust_departments',
  'custom_sku_stocked',
  'custom_sku_header',
  'sku_grouping_master',
  'cart_orders_history_detail',
  'cart_orders_history_master',
  'purchase_orders',
  'purchase_orders_detail',
  'product_info',
]

export const sidebarData: MainRoutes[] = generateRoutes(tables)
