export interface Role {
  name: string
  status: number
  permissions: Permission[]
}
export interface Permission {
  menu_id: number
  name: string
  type: 'public' | 'private'
  status: boolean
}

export interface ActionTypes {
  USER_LOGIN: string
  USER_LOGOUT: string
  CURRENT_USER: string
}
