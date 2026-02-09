import Image from 'next/image'

import toro from '../../../public/bull.png'

interface BullImageProps {
  src: string
  alt: string
  size?: 'sm' | 'md' | 'lg'
}

const sizeStyles = {
  sm: 'w-16 h-16',
  md: 'w-20 h-20',
  lg: 'w-24 h-24',
}

export default function BullImage({ alt, size = 'md' }: BullImageProps) {
  return (
    <div className={`${sizeStyles[size]} rounded-lg overflow-hidden relative bg-neutral-200`}>
      <Image
        src={toro}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
    </div>
  )
}
