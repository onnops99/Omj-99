import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Caption} from './components/Caption';
import {Lemang} from './components/Lemang';
import {World} from './components/World';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const HookScene: React.FC = () => {
  return (
    <World>
      <Caption>Tebing Tinggi punya julukan unik: Kota Lemang!</Caption>
      <Lemang x={300} y={620} scale={1.8} rotation={-10} />
      <Lemang x={650} y={900} scale={1} rotation={18} />
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 1280,
          textAlign: 'center',
          fontFamily: 'Arial, Helvetica, sans-serif',
          fontSize: 92,
          fontWeight: 900,
          color: '#3E5732',
          letterSpacing: 4,
        }}
      >
        KOTA LEMANG
      </div>
    </World>
  );
};

const LocationScene: React.FC = () => {
  return (
    <World>
      <Caption>Tebing Tinggi ada di Sumatera Utara, sekitar 80 km dari Medan.</Caption>
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 600,
          height: 700,
          backgroundColor: 'rgba(255, 250, 235, 0.9)',
          borderRadius: 32,
          boxShadow: '0 16px 0 rgba(59, 42, 32, 0.12)',
          overflow: 'hidden',
        }}
      >
        <svg width="920" height="700" viewBox="0 0 920 700">
          <path d="M180 180 C350 220 520 340 700 480" stroke="#D95D39" strokeWidth="8" strokeDasharray="18 14" fill="none" />
          <circle cx="180" cy="180" r="26" fill="#3E5732" />
          <circle cx="700" cy="480" r="26" fill="#D95D39" />
          <text x="100" y="130" fontFamily="Arial" fontSize="44" fontWeight="700" fill="#3B2A20">Medan</text>
          <text x="500" y="570" fontFamily="Arial" fontSize="44" fontWeight="700" fill="#3B2A20">Tebing Tinggi</text>
          <text x="380" y="300" fontFamily="Arial" fontSize="38" fontWeight="700" fill="#D95D39">± 80 km</text>
        </svg>
      </div>
      <Lemang x={740} y={1320} scale={0.8} rotation={15} />
    </World>
  );
};

const ProcessScene: React.FC = () => {
  const frame = useCurrentFrame();
  const steps = [
    {number: '1', text: 'Beras ketan + santan', top: 560},
    {number: '2', text: 'Dimasukkan ke dalam bambu', top: 900},
    {number: '3', text: 'Dibakar sampai matang', top: 1240},
  ];

  return (
    <World>
      <Caption>Lemang dibuat dari beras ketan dan santan, dimasak di dalam bambu.</Caption>
      {steps.map((step, i) => {
        const enter = interpolate(frame, [i * 25, i * 25 + 20], [0, 1], clamp);

        return (
          <div
            key={step.number}
            style={{
              position: 'absolute',
              left: 100,
              right: 100,
              top: step.top,
              height: 220,
              backgroundColor: 'rgba(255, 250, 235, 0.92)',
              borderRadius: 28,
              display: 'flex',
              alignItems: 'center',
              padding: '0 28px',
              boxSizing: 'border-box',
              boxShadow: '0 12px 0 rgba(59, 42, 32, 0.12)',
              opacity: enter,
              transform: `translateX(${(1 - enter) * 80}px)`,
            }}
          >
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: '50%',
                backgroundColor: '#F6C453',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 48,
                fontWeight: 900,
                color: '#3B2A20',
                flexShrink: 0,
              }}
            >
              {step.number}
            </div>
            <div
              style={{
                marginLeft: 24,
                fontFamily: 'Arial, Helvetica, sans-serif',
                fontSize: 44,
                fontWeight: 700,
                color: '#3B2A20',
                lineHeight: 1.2,
              }}
            >
              {step.text}
            </div>
          </div>
        );
      })}
    </World>
  );
};

const StreetStall: React.FC<{x: number; color: string; frame: number; offset: number}> = ({
  x,
  color,
  frame,
  offset,
}) => {
  const bob = Math.sin((frame + offset) / 15) * 6;

  return (
    <div style={{position: 'absolute', left: x, top: 820, width: 260, height: 420, transform: `translateY(${bob}px)`}}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          height: 80,
          backgroundColor: color,
          borderRadius: '20px 20px 0 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'Arial, Helvetica, sans-serif',
          fontSize: 34,
          fontWeight: 900,
          color: '#3B2A20',
        }}
      >
        LEMANG
      </div>
      <div style={{position: 'absolute', left: 20, top: 80, bottom: 0, width: 16, backgroundColor: '#8B5A2B'}} />
      <div style={{position: 'absolute', right: 20, top: 80, bottom: 0, width: 16, backgroundColor: '#8B5A2B'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 60, height: 90, backgroundColor: '#8B5A2B', borderRadius: 12}} />
      <Lemang x={55} y={150} scale={0.65} rotation={90} />
    </div>
  );
};

const StreetScene: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <World>
      <Caption>Penjual lemang mudah ditemukan di sepanjang jalan kota, termasuk Lemang Batok.</Caption>
      <div style={{position: 'absolute', left: 60, right: 60, top: 1240, height: 300, backgroundColor: '#6B6B6B', borderRadius: 24}} />
      <StreetStall x={60} color="#D95D39" frame={frame} offset={0} />
      <StreetStall x={410} color="#F6C453" frame={frame} offset={20} />
      <StreetStall x={760} color="#7FA65A" frame={frame} offset={40} />
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 1320,
          textAlign: 'center',
          fontFamily: 'Arial, Helvetica, sans-serif',
          fontSize: 36,
          fontWeight: 700,
          color: '#FFF3D6',
        }}
      >
        Jalan KH Dahlan / Tjong A Fie
      </div>
    </World>
  );
};

const NicknameScene: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 30], [0.85, 1], clamp);

  return (
    <World>
      <Caption>Karena lemang begitu khas dan mudah ditemukan, Tebing Tinggi dijuluki Kota Lemang.</Caption>
      <div
        style={{
          position: 'absolute',
          left: 100,
          right: 100,
          top: 650,
          height: 600,
          backgroundColor: '#3E5732',
          borderRadius: 40,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${enter})`,
          boxShadow: '0 18px 0 rgba(59, 42, 32, 0.12)',
        }}
      >
        <div
          style={{
            fontFamily: 'Arial, Helvetica, sans-serif',
            fontSize: 110,
            fontWeight: 900,
            color: '#FFF3D6',
            textAlign: 'center',
            lineHeight: 1.05,
            letterSpacing: 4,
          }}
        >
          KOTA<br />LEMANG
        </div>
      </div>
      <Lemang x={90} y={1300} scale={0.9} rotation={-20} />
      <Lemang x={420} y={1320} scale={1} rotation={0} />
      <Lemang x={750} y={1300} scale={0.9} rotation={20} />
    </World>
  );
};

const ClosingScene: React.FC = () => {
  return (
    <World>
      <Caption accent="#7FA65A">Jadi, julukan Kota Lemang lahir dari kuliner khas yang melekat dengan identitas kota.</Caption>
      <Lemang x={390} y={650} scale={1.25} rotation={-8} />
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 1200,
          textAlign: 'center',
          fontFamily: 'Arial, Helvetica, sans-serif',
          fontSize: 72,
          fontWeight: 900,
          color: '#3E5732',
          lineHeight: 1.1,
        }}
      >
        TEBING TINGGI<br />KOTA LEMANG
      </div>
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1450,
          textAlign: 'center',
          fontFamily: 'Arial, Helvetica, sans-serif',
          fontSize: 36,
          fontWeight: 700,
          color: '#3E5732',
        }}
      >
        Terima kasih sudah menonton!
      </div>
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1540,
          padding: 18,
          backgroundColor: 'rgba(255, 250, 235, 0.88)',
          borderRadius: 18,
          fontFamily: 'Arial, Helvetica, sans-serif',
          fontSize: 28,
          color: '#3B2A20',
          textAlign: 'center',
        }}
      >
        Sumber: Pemkot Tebing Tinggi &amp; detikSumut
      </div>
    </World>
  );
};

export const KotaLemang: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#FFF3D6'}}>
      <Sequence durationInFrames={450}>
        <HookScene />
        <Audio src={staticFile('narration-01.wav')} />
      </Sequence>
      <Sequence from={450} durationInFrames={450}>
        <LocationScene />
        <Audio src={staticFile('narration-02.wav')} />
      </Sequence>
      <Sequence from={900} durationInFrames={450}>
        <ProcessScene />
        <Audio src={staticFile('narration-03.wav')} />
      </Sequence>
      <Sequence from={1350} durationInFrames={450}>
        <StreetScene />
        <Audio src={staticFile('narration-04.wav')} />
      </Sequence>
      <Sequence from={1800} durationInFrames={450}>
        <NicknameScene />
        <Audio src={staticFile('narration-05.wav')} />
      </Sequence>
      <Sequence from={2250} durationInFrames={450}>
        <ClosingScene />
        <Audio src={staticFile('narration-06.wav')} />
      </Sequence>
    </AbsoluteFill>
  );
};
