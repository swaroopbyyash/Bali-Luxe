'use client';

/**
 * Magnetic
 *
 * Standardized static wrapper (cursor-pull elastic wobble removed for
 * consistent, grounded button micro-interactions sitewide).
 */
export default function Magnetic({
  children,
  strength: _strength = 0.35,
  className = '',
  style = {},
  as: Component = 'div',
  ...rest
}) {
  return (
    <Component
      className={`magnetic-wrap ${className}`.trim()}
      style={{
        display: 'inline-block',
        ...style,
      }}
      {...rest}
    >
      {children}
    </Component>
  );
}
