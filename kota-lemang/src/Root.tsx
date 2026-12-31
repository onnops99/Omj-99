import React from 'react';
import {Composition} from 'remotion';
import {KotaLemang} from './KotaLemang';

export const KotaLemangRoot: React.FC = () => {
  return (
    <Composition
      id="KotaLemang"
      component={KotaLemang}
      durationInFrames={2700}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
