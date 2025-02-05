declare interface Window {
  $message?: {
    error: (msg: string) => void
    success?: (msg: string) => void
    info?: (msg: string) => void
    warn?: (msg: string) => void
  }
}

declare type PageModule = {
  default: React.ComponentType
  meta?: {
    roles?: string[]
  }
}

declare type Pages = {
  [key: string]: PageModule
}

declare interface Route {
  path: string
  layout?: string
  roles?: string[]
  children?: Route[]
  element: ComponentType
}

declare interface GroupRoute {
  path?: string
  roles?: string[]
  children?: Route[]
  element: ComponentType
}

declare interface GroupLayoutRoute {
  roles?: string[]
  children: GroupRoute[]
  element: ComponentType | null
}

declare type Variant = 'solid' | 'outline' | 'flat'
declare type ClassName = string
declare type Color = 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'danger' | 'accent'

declare interface Children {
  children: ReactNode
}
declare interface ChildrenWithElement extends Children {
  as?: ElementType
}

declare type Theme = 'light' | 'dark'

declare type InputChangeEvent = ChangeEvent<HTMLInputElement>

declare type ErrorType = {
  name: string | null
  state: boolean
  message: string | null
}

declare type ToastProps = {
  message: string
  type: 'success' | 'warning' | 'error'
  state: boolean
}
