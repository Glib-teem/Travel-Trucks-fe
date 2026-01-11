// components/Icon/Icon.tsx
import React from 'react';

interface IconProps {
  name: string;
  width?: number;
  height?: number;
  className?: string;
}

export const Icon: React.FC<IconProps> = ({
  name,
  width = 40,
  height = 40,
  className = '',
}) => {
  return (
    <svg
      width={width}
      height={height}
      className={className}
    >
      <use href={`/sprite.svg#${name}`} />
    </svg>
  );
};

export default Icon;
