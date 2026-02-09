import { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'

type TextVariant =
  | 'display' // Título principal muy grande
  | 'h1' // Título de página
  | 'h2' // Título de sección
  | 'h3' // Título de subsección
  | 'h4' // Título pequeño
  | 'body' // Texto normal
  | 'small' // Texto pequeño
  | 'caption' // Texto muy pequeño/secundario

type TextColor =
  | 'primary' // Blanco
  | 'secondary' // Gris claro
  | 'tertiary' // Gris medio
  | 'grey' // Gris oscuro
  | 'success' // Verde
  | 'error' // Rojo
  | 'warning' // Amarillo

type TextAlign = 'left' | 'center' | 'right'

type TextWeight = 'normal' | 'medium' | 'semibold' | 'bold'

interface TextOwnProps<E extends ElementType = ElementType> {
  as?: E
  variant?: TextVariant
  color?: TextColor
  align?: TextAlign
  weight?: TextWeight
  className?: string
  children: ReactNode
}

type TextProps<E extends ElementType> = TextOwnProps<E> &
  Omit<ComponentPropsWithoutRef<E>, keyof TextOwnProps>

const variantStyles: Record<TextVariant, string> = {
  display: 'text-4xl md:text-5xl lg:text-6xl',
  h1: 'text-3xl md:text-4xl',
  h2: 'text-2xl md:text-3xl',
  h3: 'text-xl md:text-2xl',
  h4: 'text-lg md:text-xl',
  body: 'text-base',
  small: 'text-sm',
  caption: 'text-xs',
}

const colorStyles: Record<TextColor, string> = {
  primary: 'text-white',
  secondary: 'text-neutral-300',
  tertiary: 'text-neutral-400',
  grey: 'text-neutral-600',
  success: 'text-green-500',
  error: 'text-red-500',
  warning: 'text-yellow-500',
}

const alignStyles: Record<TextAlign, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
}

const weightStyles: Record<TextWeight, string> = {
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
}

const defaultElement: Record<TextVariant, ElementType> = {
  display: 'h1',
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  body: 'p',
  small: 'p',
  caption: 'span',
}

export default function Text<E extends ElementType = 'p'>({
  as,
  variant = 'body',
  color = 'primary',
  align = 'left',
  weight = 'normal',
  className = '',
  children,
  ...props
}: TextProps<E>) {
  const Component = as || defaultElement[variant]

  const classes = [
    variantStyles[variant],
    colorStyles[color],
    alignStyles[align],
    weightStyles[weight],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  )
}
