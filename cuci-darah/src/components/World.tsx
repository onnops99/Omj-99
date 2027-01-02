import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const World: React.FC<{children?: React.ReactNode}> = ({children}) => {
  const frame = useCurrentFrame();
  const blobX = interpolate(frame, [0, 450], [0, 60], clamp);
  const waveShift = interpolate(frame, [0, 450], [0, -24], clamp);

  return (
    <AbsoluteFill style={{backgroundColor: '#EAF6F6', overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          left: -120 + blobX,
          top: 300,
          width: 360,
          height: 360,
          borderRadius: '50%',
          backgroundColor: '#D7F0EE',
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: -100 - blobX * 0.5,
          top: 700,
          width: 300,
          height: 300,
          borderRadius: '50%',
          backgroundColor: '#CDE7F5',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 120,
          height: 120,
          borderRadius: '50%',
          backgroundColor: '#FFFFFF',
          right: 90,
          top: 180,
          boxShadow: '0 0 0 20px rgba(42, 157, 143, 0.12)',
        }}
      >
        <div style={{position: 'absolute', left: 50, top: 25, width: 20, height: 70, backgroundColor: '#2A9D8F', borderRadius: 6}} />
        <div style={{position: 'absolute', left: 25, top: 50, width: 70, height: 20, backgroundColor: '#2A9D8F', borderRadius: 6}} />
      </div>
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translateX(${waveShift}px) scale(1.05)`,
        }}
      >
        <path d="M0 1250 Q270 1150 540 1250 T1080 1230 L1080 1920 L0 1920 Z" fill="#BFE3DF" />
        <path d="M0 1400 Q300 1300 600 1400 T1080 1380 L1080 1920 L0 1920 Z" fill="#8FCFC8" />
        <path d="M0 1580 Q300 1480 600 1580 T1080 1560 L1080 1920 L0 1920 Z" fill="#5FB3AC" />
      </svg>
      {children}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 180, backgroundColor: '#2A9D8F'}} />
    </AbsoluteFill>
  );
};
