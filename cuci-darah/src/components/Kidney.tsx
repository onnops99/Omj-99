import React from 'react';

export const Kidney: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotation?: number;
  flip?: boolean;
}> = ({x, y, scale = 1, rotation = 0, flip = false}) => {
  return (
    <svg
      width={240 * scale}
      height={240 * scale}
      viewBox="0 0 240 240"
      style={{
        position: 'absolute',
        left: x,
        top: y,
        overflow: 'visible',
        transform: `rotate(${rotation}deg) scaleX(${flip ? -1 : 1})`,
        filter: 'drop-shadow(0 14px 10px rgba(23, 63, 79, 0.16))',
      }}
    >
      <path
        d="M130 25 C80 20 45 60 50 115 C55 170 90 215 135 215 C180 215 205 175 195 135 C188 105 160 100 145 120 C130 140 105 130 105 105 C105 75 125 25 130 25 Z"
        fill="#F4A6A6"
        stroke="#D97C7C"
        strokeWidth={6}
      />
      <path d="M105 55 C80 75 75 110 85 140 C95 170 120 185 145 175 C120 165 105 140 110 110 C113 90 120 70 105 55 Z" fill="#F8C4C4" />
    </svg>
  );
};
