import React from 'react';

export const DialysisMachine: React.FC<{x: number; y: number; scale?: number}> = ({
  x,
  y,
  scale = 1,
}) => {
  return (
    <svg
      width={600 * scale}
      height={700 * scale}
      viewBox="0 0 600 700"
      style={{
        position: 'absolute',
        left: x,
        top: y,
        overflow: 'visible',
        filter: 'drop-shadow(0 16px 10px rgba(23, 63, 79, 0.16))',
      }}
    >
      <path d="M340 250 C430 250 430 180 500 180" stroke="#D95D39" strokeWidth={12} fill="none" strokeLinecap="round" />
      <path d="M500 500 C430 500 430 480 340 480" stroke="#2A9D8F" strokeWidth={12} fill="none" strokeLinecap="round" />
      <rect x={40} y={60} width={300} height={480} rx={36} fill="#FFFFFF" stroke="#2A9D8F" strokeWidth={8} />
      <rect x={80} y={110} width={220} height={130} rx={16} fill="#EAF6F6" stroke="#2A9D8F" strokeWidth={4} />
      <text x={190} y={195} textAnchor="middle" fontFamily="Arial" fontSize={64} fontWeight={900} fill="#2A9D8F">HD</text>
      <circle cx={100} cy={290} r={16} fill="#F6C453" />
      <circle cx={150} cy={290} r={16} fill="#D95D39" />
      <circle cx={200} cy={290} r={16} fill="#2A9D8F" />
      <rect x={70} y={540} width={240} height={30} rx={15} fill="#2A9D8F" />
      <rect x={450} y={140} width={100} height={360} rx={45} fill="#F6C453" stroke="#B07C2A" strokeWidth={6} />
      <path d="M455 230 H545 M455 320 H545 M455 410 H545" stroke="#B07C2A" strokeWidth={5} />
      <ellipse cx={500} cy={155} rx={42} ry={14} fill="#FFE3A3" />
      <text x={190} y={650} textAnchor="middle" fontFamily="Arial" fontSize={30} fontWeight={700} fill="#173F4F">Mesin</text>
      <text x={500} y={650} textAnchor="middle" fontFamily="Arial" fontSize={30} fontWeight={700} fill="#173F4F">Filter</text>
    </svg>
  );
};
