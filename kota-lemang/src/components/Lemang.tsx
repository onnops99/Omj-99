import React from 'react';

export const Lemang: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotation?: number;
}> = ({x, y, scale = 1, rotation = 0}) => {
  return (
    <svg
      width={240 * scale}
      height={320 * scale}
      viewBox="0 0 240 320"
      style={{
        position: 'absolute',
        left: x,
        top: y,
        overflow: 'visible',
        transform: `rotate(${rotation}deg)`,
        filter: 'drop-shadow(0 16px 10px rgba(60, 42, 32, 0.22))',
      }}
    >
      <path d="M120 15 C70 15 45 75 55 150 C65 225 105 285 120 305 C135 285 175 225 185 150 C195 75 170 15 120 15 Z" fill="#6B8E4E" />
      <rect x={75} y={45} width={90} height={230} rx={42} fill="#8B5A2B" />
      <rect x={75} y={45} width={90} height={230} rx={42} fill="none" stroke="#5C3A21" strokeWidth={6} />
      <ellipse cx={120} cy={55} rx={45} ry={16} fill="#D9B382" />
      <ellipse cx={120} cy={55} rx={32} ry={10} fill="#FFF3D6" />
      <path d="M75 110 H165 M75 180 H165 M75 250 H165" stroke="#5C3A21" strokeWidth={6} />
      <path d="M120 45 V275" stroke="#6B4226" strokeWidth={5} opacity={0.6} />
      <path d="M58 92 Q120 48 182 92" stroke="#3E5732" strokeWidth={8} fill="none" strokeLinecap="round" />
    </svg>
  );
};
