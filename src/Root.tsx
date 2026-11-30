import React from 'react';
import { Composition } from 'remotion';
import { PeaceOutMograph } from './PeaceOutMograph';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="PeaceOutMograph"
        component={PeaceOutMograph}
        durationInFrames={1320}
        fps={60}
        width={1080}
        height={1920}
      />
    </>
  );
};
