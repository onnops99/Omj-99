import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const World: React.FC<{children?: React.ReactNode}> = ({children}) => {
  const frame = useCurrentFrame();
  const cloudX = interpolate(frame, [0, 450], [0, 90], clamp);
  const hillShift = interpolate(frame, [0, 450], [0, -28], clamp);

  return (
    <AbsoluteFill style={{backgroundColor: '#FFF3D6', overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          width: 140,
          height: 140,
          borderRadius: '50%',
          backgroundColor: '#F6C453',
          right: 80,
          top: 180,
          boxShadow: '0 0 0 24px rgba(246, 196, 83, 0.18)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 80 + cloudX,
          top: 360,
          width: 180,
          height: 58,
          borderRadius: 50,
          backgroundColor: 'rgba(255, 255, 255, 0.75)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 620 + cloudX * 0.6,
          top: 520,
          width: 140,
          height: 48,
          borderRadius: 45,
          backgroundColor: 'rgba(255, 255, 255, 0.55)',
        }}
      />
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translateX(${hillShift}px) scale(1.05)`,
        }}
      >
        <path d="M0 1050 Q270 900 540 1050 T1080 1020 L1080 1920 L0 1920 Z" fill="#A8C686" />
        <path d="M0 1200 Q300 1050 600 1200 T1080 1180 L1080 1920 L0 1920 Z" fill="#7FA65A" />
        <path d="M0 1400 Q300 1280 600 1400 T1080 1380 L1080 1920 L0 1920 Z" fill="#5F8748" />
        <path d="M0 1600 Q300 1500 600 1600 T1080 1580 L1080 1920 L0 1920 Z" fill="#496B3A" />
      </svg>
      {children}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 180, backgroundColor: '#3E5732'}} />
    </AbsoluteFill>
  );
};
