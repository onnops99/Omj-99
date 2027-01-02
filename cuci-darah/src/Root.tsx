import React from 'react';
import {Composition} from 'remotion';
import {CuciDarah} from './CuciDarah';

export const CuciDarahRoot: React.FC = () => {
  return (
    <Composition
      id="CuciDarah"
      component={CuciDarah}
      durationInFrames={2700}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
