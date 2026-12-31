import React from 'react';

type AntProps = {
  frame: number;
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  offset?: number;
  carryingFood?: boolean;
  color?: string;
};

export const Ant: React.FC<AntProps> = ({
  frame,
  x,
  y,
  scale = 1,
  flip = false,
  offset = 0,
  carryingFood = false,
  color = '#3B2A20',
}) => {
  const step = Math.sin((frame + offset) / 4);
  const leg = (phase: number) => step * 18 * phase;

  return (
    <svg
      width={240 * scale}
      height={160 * scale}
      viewBox="0 0 240 160"
      style={{
        position: 'absolute',
        left: x,
        top: y,
        overflow: 'visible',
        transform: flip ? 'scaleX(-1)' : undefined,
        filter: 'drop-shadow(0 12px 8px rgba(60, 42, 32, 0.22))',
      }}
    >
      <g stroke={color} strokeWidth={8} strokeLinecap="round" fill="none">
        <path d="M118 82 L82 128" transform={`rotate(${leg(1)} 118 82)`} />
        <path d="M126 86 L126 138" transform={`rotate(${leg(-1)} 126 86)`} />
        <path d="M134 82 L170 128" transform={`rotate(${leg(1)} 134 82)`} />
        <path d="M112 78 L70 104" transform={`rotate(${leg(-1)} 112 78)`} />
        <path d="M130 76 L154 104" transform={`rotate(${leg(1)} 130 76)`} />
        <path d="M140 78 L184 100" transform={`rotate(${leg(-1)} 140 78)`} />
      </g>
      <ellipse cx={66} cy={78} rx={42} ry={29} fill={color} />
      <ellipse cx={122} cy={80} rx={27} ry={22} fill={color} />
      <circle cx={166} cy={72} r={27} fill={color} />
      <path d="M176 50 Q196 22 214 30" stroke={color} strokeWidth={7} strokeLinecap="round" fill="none" />
      <path d="M184 58 Q214 48 226 62" stroke={color} strokeWidth={7} strokeLinecap="round" fill="none" />
      <circle cx={176} cy={66} r={5} fill="#FFF7E8" />
      <circle cx={178} cy={66} r={2.5} fill="#1F1712" />
      {carryingFood ? (
        <g>
          <circle cx={205} cy={92} r={18} fill="#F6C453" stroke="#D99A2B" strokeWidth={5} />
          <path d="M196 88 Q205 80 214 88" stroke="#FFF1B8" strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      ) : null}
    </svg>
  );
};
