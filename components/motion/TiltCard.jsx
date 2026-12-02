'use client';

/**
 * SubtleCardWrapper (Neutralizes 3D mouse tracking tilt)
 * Provides a clean luxury wrapper with subtle CSS hover lift.
 */
export default function TiltCard({
  children,
  className = '',
  style = {},
  as: Component = 'div',
  ...rest
}) {
  return (
    <Component
      className={`subtle-card-wrap ${className}`}
      style={{ position: 'relative', ...style }}
      {...rest}
    >
      {children}
    </Component>
  );
}
