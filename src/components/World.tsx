import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const World: React.FC<{children?: React.ReactNode}> = ({children}) => {
  const frame = useCurrentFrame();
  const cloudX = interpolate(frame, [0, 450], [0, 120], clamp);
  const hillShift = interpolate(frame, [0, 450], [0, -36], clamp);

  return (
    <AbsoluteFill style={{backgroundColor: '#F8E7C3', overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          width: 180,
          height: 180,
          borderRadius: '50%',
          backgroundColor: '#F6C453',
          right: 180,
          top: 110,
          boxShadow: '0 0 0 28px rgba(246, 196, 83, 0.18)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 160 + cloudX,
          top: 170,
          width: 220,
          height: 70,
          borderRadius: 60,
          backgroundColor: 'rgba(255, 255, 255, 0.75)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 720 + cloudX * 0.6,
          top: 290,
          width: 160,
          height: 54,
          borderRadius: 50,
          backgroundColor: 'rgba(255, 255, 255, 0.55)',
        }}
      />
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translateX(${hillShift}px) scale(1.05)`,
        }}
      >
        <path d="M0 620 Q300 470 650 620 T1350 600 T1920 630 L1920 1080 L0 1080 Z" fill="#A8C686" />
        <path d="M0 720 Q380 580 760 720 T1500 700 T1920 730 L1920 1080 L0 1080 Z" fill="#7FA65A" />
        <path d="M0 820 Q480 700 960 820 T1920 810 L1920 1080 L0 1080 Z" fill="#5F8748" />
        <path d="M0 900 Q500 820 1000 900 T1920 890 L1920 1080 L0 1080 Z" fill="#496B3A" />
      </svg>
      {children}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 110, backgroundColor: '#3E5732'}} />
    </AbsoluteFill>
  );
};
