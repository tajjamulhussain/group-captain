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
]
