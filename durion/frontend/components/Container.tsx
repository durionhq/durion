import React from 'react';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  narrow?: boolean;
}

/**
 * Editorial content container
 * Centered with appropriate max-width and padding
 */
export function Container({
  children,
  className = '',
  narrow = false,
}: ContainerProps) {
  const maxWidth = narrow ? '720px' : '1200px';

  return (
    <div
      className={`mx-auto px-8 ${className}`}
      style={{ maxWidth }}
    >
      {children}
    </div>
  );
}
