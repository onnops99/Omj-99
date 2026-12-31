import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const Caption: React.FC<{children: React.ReactNode; accent?: string}> = ({
  children,
  accent = '#F6C453',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 18, stiffness: 120}});
  const opacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: 60,
        right: 60,
        top: 100,
        zIndex: 20,
        display: 'flex',
        justifyContent: 'center',
        opacity,
        transform: `translateY(${(1 - enter) * 40}px)`,
      }}
    >
      <div
        style={{
          maxWidth: 900,
          padding: '26px 36px',
          borderRadius: 26,
          backgroundColor: 'rgba(255, 250, 235, 0.95)',
          color: '#3B2A20',
          fontFamily: 'Arial, Helvetica, sans-serif',
          fontSize: 52,
          fontWeight: 800,
          lineHeight: 1.18,
          textAlign: 'center',
          boxShadow: '0 14px 0 rgba(59, 42, 32, 0.12)',
          borderBottom: `8px solid ${accent}`,
        }}
      >
        {children}
      </div>
    </div>
  );
};
