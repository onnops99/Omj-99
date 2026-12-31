import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Ant} from './components/Ant';
import {Caption} from './components/Caption';
import {World} from './components/World';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const PheromoneDots: React.FC<{frame: number; animated?: boolean}> = ({
  frame,
  animated = false,
}) => {
  return (
    <>
      {Array.from({length: 16}, (_, i) => {
        const appear = animated
          ? interpolate(frame, [30 + i * 18, 50 + i * 18], [0, 1], clamp)
          : 1;
        const pulse = 0.75 + Math.sin((frame + i * 8) / 10) * 0.25;

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 250 + i * 88,
              top: 812 + Math.sin(i * 1.4) * 22,
              width: 28,
              height: 28,
              borderRadius: '50%',
              backgroundColor: '#FFE8A3',
              boxShadow: '0 0 26px 12px rgba(255, 214, 102, 0.5)',
              opacity: appear * pulse,
              transform: `scale(${appear})`,
            }}
          />
        );
      })}
    </>
  );
};

const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [0, 149], [180, 1350], clamp);

  return (
    <World>
      <Caption>Mengapa semut jalannya beriringan?</Caption>
      <Ant frame={frame} x={x} y={690} scale={1.25} />
    </World>
  );
};

const DiscoverScene: React.FC = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [0, 220], [180, 1320], clamp);
  const carrying = frame >= 220;
  const foodOpacity = interpolate(frame, [0, 30], [0, 1], clamp);

  return (
    <World>
      <Caption>Seekor semut menemukan makanan.</Caption>
      <div
        style={{
          position: 'absolute',
          left: 1540,
          top: 760,
          width: 70,
          height: 70,
          borderRadius: '50%',
          backgroundColor: '#F6C453',
          border: '8px solid #D99A2B',
          opacity: carrying ? 0 : foodOpacity,
          boxShadow: '0 12px 0 rgba(59, 42, 32, 0.15)',
        }}
      />
      <Ant frame={frame} x={x} y={690} scale={1.25} carryingFood={carrying} />
    </World>
  );
};

const ReturnScene: React.FC = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [0, 360], [1320, 180], clamp);

  return (
    <World>
      <Caption>Saat pulang, semut meninggalkan jejak feromon.</Caption>
      <PheromoneDots frame={frame} animated />
      <Ant frame={frame} x={x} y={690} scale={1.25} flip carryingFood />
    </World>
  );
};

const FollowScene: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <World>
      <Caption>Semut lain mengikuti jejak aroma itu.</Caption>
      <PheromoneDots frame={frame} />
      {Array.from({length: 4}, (_, i) => {
        const start = i * 45;
        const x = interpolate(frame, [start, 300 + start], [180, 1320], clamp);
        const opacity = interpolate(frame, [start, start + 15], [0, 1], clamp);

        return (
          <div key={i} style={{opacity}}>
            <Ant
              frame={frame}
              offset={i * 17}
              x={x}
              y={690 + (i % 2) * 40}
              scale={1.05 + (i % 2) * 0.1}
            />
          </div>
        );
      })}
    </World>
  );
};

const ExplainScene: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <World>
      <Sequence durationInFrames={210}>
        <Caption>Semakin banyak yang lewat, jejak semakin kuat.</Caption>
      </Sequence>
      <Sequence from={210} durationInFrames={240}>
        <Caption accent="#7FA65A">Mereka beriringan karena mengikuti jejak feromon.</Caption>
      </Sequence>
      <PheromoneDots frame={frame} />
      {Array.from({length: 5}, (_, i) => {
        const x = interpolate(frame, [0, 450], [80 + i * 180, 500 + i * 180], clamp);

        return (
          <Ant
            key={i}
            frame={frame}
            offset={i * 13}
            x={x}
            y={690 + (i % 2) * 40}
            scale={1 + (i % 2) * 0.1}
          />
        );
      })}
    </World>
  );
};

export const AntTrail: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#F8E7C3'}}>
      <Sequence durationInFrames={150}>
        <HookScene />
        <Audio src={staticFile('narration-01.wav')} />
      </Sequence>
      <Sequence from={150} durationInFrames={300}>
        <DiscoverScene />
        <Audio src={staticFile('narration-02.wav')} />
      </Sequence>
      <Sequence from={450} durationInFrames={450}>
        <ReturnScene />
        <Audio src={staticFile('narration-03.wav')} />
      </Sequence>
      <Sequence from={900} durationInFrames={450}>
        <FollowScene />
        <Audio src={staticFile('narration-04.wav')} />
      </Sequence>
      <Sequence from={1350} durationInFrames={450}>
        <ExplainScene />
        <Audio src={staticFile('narration-05.wav')} />
      </Sequence>
    </AbsoluteFill>
  );
};
