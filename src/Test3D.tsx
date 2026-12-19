// minimal ThreeCanvas smoke test (dev only)
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';

const Spin: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <mesh rotation={[0.3, f / 30, 0]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#cc3322" />
    </mesh>
  );
};

export const Test3D: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#000'}}>
    <ThreeCanvas width={540} height={960} gl={{preserveDrawingBuffer: true}} camera={{fov: 40, position: [0, 1.5, 4]}}>
      <ambientLight intensity={1.2} />
      <directionalLight position={[2, 4, 3]} intensity={2} />
      <Spin />
    </ThreeCanvas>
  </AbsoluteFill>
);
