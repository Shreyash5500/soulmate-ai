// @ts-nocheck
import React, { Suspense } from 'react';

// Dynamically require react-three modules at runtime on web to avoid bundling them
let Canvas: any = null;
let OrbitControls: any = null;
let Environment: any = null;
let useGLTF: any = null;

try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const r3 = require('@react-three/fiber');
  Canvas = r3.Canvas;
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const drei = require('@react-three/drei');
  OrbitControls = drei.OrbitControls;
  Environment = drei.Environment;
  useGLTF = drei.useGLTF;
} catch (e) {
  // modules not available; AvatarView will fallback
}

function Model({ url }: { url: string }) {
  // Only call useGLTF hook if it's available (loaded successfully)
  let gltf: any = null;
  if (useGLTF) {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    gltf = useGLTF(url);
  }
  return gltf ? <primitive object={gltf.scene} dispose={null} /> : null;
}

export default function AvatarViewR3F({ url = 'https://modelviewer.dev/shared-assets/models/Astronaut.glb' }: any) {
  if (!Canvas) {
    return <div style={{ width: '100%', height: 360 }}>3D viewer unavailable</div>;
  }

  return (
    <div style={{ width: '100%', height: 360 }}>
      <Canvas camera={{ position: [0, 1.2, 2.5], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <Suspense fallback={null}>
          <Model url={url} />
          <Environment preset="city" />
        </Suspense>
        <OrbitControls enablePan={false} />
      </Canvas>
    </div>
  );
}

useGLTF && useGLTF.preload && useGLTF.preload('https://modelviewer.dev/shared-assets/models/Astronaut.glb');
