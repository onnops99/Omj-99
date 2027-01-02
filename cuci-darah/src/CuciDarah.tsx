import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Caption} from './components/Caption';
import {DialysisMachine} from './components/DialysisMachine';
import {Kidney} from './components/Kidney';
import {World} from './components/World';

const HookScene: React.FC = () => {
  return (
    <World>
      <Caption>Apa itu cuci darah?!</Caption>
      <Kidney x={300} y={620} scale={1.8} rotation={-10} />
      <Kidney x={620} y={850} scale={1.1} rotation={12} flip />
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 1250,
          textAlign: 'center',
          fontFamily: 'Arial, Helvetica, sans-serif',
          fontSize: 92,
          fontWeight: 900,
          color: '#173F4F',
        }}
      >
        CUCI DARAH?!
      </div>
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 1380,
          textAlign: 'center',
          fontFamily: 'Arial, Helvetica, sans-serif',
          fontSize: 52,
          fontWeight: 800,
          color: '#2A9D8F',
          letterSpacing: 3,
        }}
      >
        HEMODIALISIS
      </div>
    </World>
  );
};

const KidneyFunctionScene: React.FC = () => {
  return (
    <World>
      <Caption>Ginjal sehat menyaring limbah dan kelebihan cairan dari darah.</Caption>
      <Kidney x={140} y={650} scale={1.1} rotation={-8} />
      <Kidney x={620} y={650} scale={1.1} rotation={8} flip />
      <div
        style={{
          position: 'absolute',
          left: 100,
          right: 100,
          top: 1050,
          padding: '36px 28px',
          backgroundColor: 'rgba(255, 255, 255, 0.92)',
          borderRadius: 28,
          boxShadow: '0 14px 0 rgba(23, 63, 79, 0.10)',
          fontFamily: 'Arial, Helvetica, sans-serif',
          fontSize: 44,
          fontWeight: 700,
          color: '#173F4F',
          textAlign: 'center',
          lineHeight: 1.3,
        }}
      >
        Limbah &amp; cairan berlebih<br />→ dibuang sebagai urine
      </div>
    </World>
  );
};

const KidneyFailureScene: React.FC = () => {
  const frame = useCurrentFrame();
  const dots = [
    {x: 250, y: 700},
    {x: 700, y: 760},
    {x: 300, y: 1000},
    {x: 720, y: 1050},
    {x: 500, y: 580},
  ];

  return (
    <World>
      <Caption>Jika ginjal tidak bekerja normal, limbah dan racun bisa menumpuk di tubuh.</Caption>
      <Kidney x={360} y={620} scale={1.5} />
      {dots.map((dot, i) => {
        const pulse = 1 + Math.sin((frame + i * 12) / 15) * 0.15;

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: dot.x,
              top: dot.y,
              width: 36,
              height: 36,
              borderRadius: '50%',
              backgroundColor: '#D95D39',
              transform: `scale(${pulse})`,
            }}
          />
        );
      })}
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 1250,
          textAlign: 'center',
          fontFamily: 'Arial, Helvetica, sans-serif',
          fontSize: 72,
          fontWeight: 900,
          color: '#D95D39',
        }}
      >
        LIMBAH MENUMPUK
      </div>
    </World>
  );
};

const DialysisProcessScene: React.FC = () => {
  const steps = ['1. Darah keluar', '2. Disaring', '3. Darah kembali'];

  return (
    <World>
      <Caption>Cuci darah menggunakan mesin untuk menyaring darah di luar tubuh.</Caption>
      <DialysisMachine x={240} y={560} />
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 1350,
          display: 'flex',
          gap: 20,
        }}
      >
        {steps.map((step) => (
          <div
            key={step}
            style={{
              flex: 1,
              padding: '24px 12px',
              backgroundColor: 'rgba(255, 255, 255, 0.92)',
              borderRadius: 20,
              fontFamily: 'Arial, Helvetica, sans-serif',
              fontSize: 34,
              fontWeight: 700,
              color: '#173F4F',
              textAlign: 'center',
            }}
          >
            {step}
          </div>
        ))}
      </div>
    </World>
  );
};

const ScheduleScene: React.FC = () => {
  const days = ['S', 'S', 'R', 'K', 'J', 'S', 'M'];
  const active = [0, 2, 4];

  return (
    <World>
      <Caption>Terapi biasanya dijadwalkan rutin, misalnya 2–3 kali seminggu, sesuai anjuran dokter.</Caption>
      <div
        style={{
          position: 'absolute',
          left: 100,
          right: 100,
          top: 650,
          height: 600,
          backgroundColor: 'rgba(255, 255, 255, 0.92)',
          borderRadius: 32,
          boxShadow: '0 14px 0 rgba(23, 63, 79, 0.10)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{display: 'flex', gap: 20}}>
          {days.map((day, i) => (
            <div
              key={i}
              style={{
                width: 80,
                height: 80,
                borderRadius: '50%',
                backgroundColor: active.includes(i) ? '#2A9D8F' : '#D7F0EE',
                color: active.includes(i) ? '#FFFFFF' : '#173F4F',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'Arial, Helvetica, sans-serif',
                fontSize: 36,
                fontWeight: 800,
              }}
            >
              {day}
            </div>
          ))}
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 1350,
          textAlign: 'center',
          fontFamily: 'Arial, Helvetica, sans-serif',
          fontSize: 72,
          fontWeight: 900,
          color: '#2A9D8F',
        }}
      >
        2–3× / MINGGU
      </div>
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1460,
          textAlign: 'center',
          fontFamily: 'Arial, Helvetica, sans-serif',
          fontSize: 36,
          fontWeight: 700,
          color: '#173F4F',
        }}
      >
        Sesuai kondisi dan anjuran dokter
      </div>
    </World>
  );
};

const ClosingScene: React.FC = () => {
  return (
    <World>
      <Caption>Cuci darah membantu menggantikan sebagian tugas ginjal, bukan menyembuhkan ginjal.</Caption>
      <Kidney x={100} y={700} scale={1.1} rotation={-8} />
      <DialysisMachine x={420} y={620} scale={0.7} />
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 1250,
          textAlign: 'center',
          fontFamily: 'Arial, Helvetica, sans-serif',
          fontSize: 72,
          fontWeight: 900,
          color: '#173F4F',
        }}
      >
        MEMBANTU GINJAL
      </div>
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1450,
          padding: 20,
          backgroundColor: 'rgba(255, 255, 255, 0.92)',
          borderRadius: 18,
          fontFamily: 'Arial, Helvetica, sans-serif',
          fontSize: 28,
          color: '#173F4F',
          textAlign: 'center',
        }}
      >
        Informasi edukasi, bukan pengganti konsultasi dokter.
      </div>
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1570,
          fontFamily: 'Arial, Helvetica, sans-serif',
          fontSize: 26,
          color: '#173F4F',
          textAlign: 'center',
        }}
      >
        Sumber: RSUD Kota Mataram &amp; Alodokter
      </div>
    </World>
  );
};

export const CuciDarah: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#EAF6F6'}}>
      <Sequence durationInFrames={450}>
        <HookScene />
        <Audio src={staticFile('narration-01.wav')} />
      </Sequence>
      <Sequence from={450} durationInFrames={450}>
        <KidneyFunctionScene />
        <Audio src={staticFile('narration-02.wav')} />
      </Sequence>
      <Sequence from={900} durationInFrames={450}>
        <KidneyFailureScene />
        <Audio src={staticFile('narration-03.wav')} />
      </Sequence>
      <Sequence from={1350} durationInFrames={450}>
        <DialysisProcessScene />
        <Audio src={staticFile('narration-04.wav')} />
      </Sequence>
      <Sequence from={1800} durationInFrames={450}>
        <ScheduleScene />
        <Audio src={staticFile('narration-05.wav')} />
      </Sequence>
      <Sequence from={2250} durationInFrames={450}>
        <ClosingScene />
        <Audio src={staticFile('narration-06.wav')} />
      </Sequence>
    </AbsoluteFill>
  );
};
