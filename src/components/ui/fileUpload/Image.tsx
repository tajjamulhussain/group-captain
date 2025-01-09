// import { Env } from '@src/constants/environments';
import { cn } from '@src/utils/styles'

interface ImageProps {
  src: string | undefined | null
  alt?: string
  className?: string
}
// const { apiUrl, apiPrefix } = Env;

export const Image: React.FC<ImageProps> = ({ src, alt, className }) => {
  return <>{src && <img loading='lazy' alt={alt} src={src} className={cn('w-full object-cover', className)} />}</>
}
