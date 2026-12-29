import 'react'

// Lets components set CSS custom properties through the style prop.
declare module 'react' {
  interface CSSProperties {
    [customProperty: `--${string}`]: string | number | undefined
  }
}
