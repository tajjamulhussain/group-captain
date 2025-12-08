import { memo, useEffect, useMemo, useState } from 'react'
import loading from '@src/assets/icons/spinning-circles.svg'
import { LucideProps } from 'lucide-react'
import dynamicIconImports from 'lucide-react/dynamicIconImports'
import { Image } from '@src/components/ui/image'

export interface IconProps extends Omit<LucideProps, 'ref'> {
  name: keyof typeof dynamicIconImports
}

type IconKey = keyof typeof dynamicIconImports

const iconLookup: Record<string, IconKey> = Object.keys(dynamicIconImports).reduce((acc, key) => {
  const typedKey = key as IconKey
  const lowerKey = key.toLowerCase()
  const sanitizedKey = lowerKey.replace(/[^a-z0-9]/g, '')

  acc[lowerKey] = typedKey
  acc[sanitizedKey] = typedKey
  return acc
}, {} as Record<string, IconKey>)

const FALLBACK_ICON_MAP: Record<string, IconKey> = {
  calendar1: 'calendar',
}

const resolveIconName = (iconName: string): IconKey | null => {
  if (!iconName) return null
  
  // Ensure iconName is a string
  if (typeof iconName !== 'string') {
    console.warn(`Icon name must be a string, received: ${typeof iconName}`)
    return null
  }

  if (iconName in dynamicIconImports) {
    return iconName as IconKey
  }

  const lower = iconName.toLowerCase()
  const sanitized = lower.replace(/[^a-z0-9]/g, '')

  if (iconLookup[lower]) {
    return iconLookup[lower]
  }

  if (iconLookup[sanitized]) {
    return iconLookup[sanitized]
  }

  if (FALLBACK_ICON_MAP[sanitized]) {
    return FALLBACK_ICON_MAP[sanitized]
  }

  console.warn(`Icon "${iconName}" not found in lucide-react dynamicIconImports.`)
  return null
}

const IconComponent = ({ name, ...props }: IconProps) => {
  const resolvedName = useMemo(() => resolveIconName(name), [name])

  const [IconModule, setIconModule] = useState<React.ComponentType<LucideProps> | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    let isMounted = true

    const loadIcon = async () => {
      if (!resolvedName) {
        setIconModule(null)
        return
      }

      setIsLoading(true)

      try {
        const moduleLoader = dynamicIconImports[resolvedName]
        if (!moduleLoader) {
          throw new Error(`Icon module "${resolvedName}" not found.`)
        }

        const module = await moduleLoader()

        if (isMounted) {
          setIconModule(() => module.default)
        }
      } catch (error) {
        console.warn(`Failed to load icon "${name}":`, error)
        if (isMounted) {
          setIconModule(null)
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    loadIcon()

    return () => {
      isMounted = false
    }
  }, [name, resolvedName])

  if (IconModule) {
    return <IconModule {...props} />
  }

  if (isLoading) {
    return (
      <div
        style={{
          width: props.size ?? 24,
          height: props.size ?? 24,
        }}
      >
        <Image alt='loader' src={loading} className='w-full' />
      </div>
    )
  }

  return null
}

export const Icon = memo(IconComponent)
