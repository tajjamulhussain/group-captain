import dynamicIconImports from 'lucide-react/dynamicIconImports'

interface SidebarData {
  id: number
  lable: string
  path: string
  icon: keyof typeof dynamicIconImports
}
export const sidebarData: SidebarData[] = [
  { id: 1, lable: 'Customer Address', path: '/', icon: 'database' },
  { id: 2, lable: 'Vendors', path: '/vendors', icon: 'database' },
  { id: 3, lable: 'Vendors Base Costs', path: '/vendors-base-costs', icon: 'database' },
  { id: 5, lable: 'Custom Sku Stocked', path: '/custom-sku-stocked', icon: 'database' },
  { id: 6, lable: 'Cust Departments', path: '/cust-departments', icon: 'database' },
  { id: 7, lable: 'Sku Grouping Master', path: '/sku-grouping-master', icon: 'database' },
  { id: 8, lable: 'Cart Orders History Detail', path: '/cart-orders-history-detail', icon: 'database' },
  { id: 9, lable: 'Cart Orders History Master', path: '/cart-orders-history-master', icon: 'database' },
  { id: 10, lable: 'Cust Addresses', path: '/cust-addresses', icon: 'database' },
  { id: 11, lable: 'Cust Companies', path: '/cust-companies', icon: 'database' },
  { id: 12, lable: 'Cust Users', path: '/cust-users', icon: 'database' },
  { id: 13, lable: 'Purchase Orders', path: '/purchase-orders', icon: 'database' },
  { id: 7, lable: 'Purchase Orders Detail', path: '/purchase-orders-detail', icon: 'database' },
]
