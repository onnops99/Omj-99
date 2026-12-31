import React from 'react';
import {Composition} from 'remotion';
import {AntTrail} from './AntTrail';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="AntTrail"
      component={AntTrail}
      durationInFrames={1800}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
