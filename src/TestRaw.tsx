// raw WebGL smoke test (dev only) - no three.js, no R3F
import React, {useEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';

export const TestRaw: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const gl = c.getContext('webgl2', {preserveDrawingBuffer: true}) || c.getContext('webgl', {preserveDrawingBuffer: true});
    if (!gl) { console.log('RAW nogl'); return; }
    gl.viewport(0, 0, c.width, c.height);
    gl.clearColor(0.9, 0.2, 0.1, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    console.log('RAW drawn ' + c.width + 'x' + c.height + ' lost=' + (gl as WebGLRenderingContext).isContextLost());
  }, []);
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <canvas ref={ref} width={540} height={960} style={{width: 540, height: 960}} />
    </AbsoluteFill>
  );
};
