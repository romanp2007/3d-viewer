import { useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Lighting } from './Lighting';
import { Floor } from './Floor';
import { ScreenshotCapture } from './ScreenshotCapture';

interface SceneCanvasProps {
  children?: React.ReactNode;
  onScreenshotReady?: (getCanvas: () => HTMLCanvasElement) => void;
}

/**
 * Главный компонент 3D-сцены
 */
export function SceneCanvas({ children, onScreenshotReady }: SceneCanvasProps) {
  const handleReady = useCallback(
    (getCanvas: () => HTMLCanvasElement) => {
      onScreenshotReady?.(getCanvas);
    },
    [onScreenshotReady]
  );

  return (
    <Canvas
      camera={{ position: [3, 2, 5], fov: 45, near: 0.1, far: 100 }}
      shadows
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
      style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(to bottom, #e0e7ff 0%, #ffffff 100%)',
      }}
    >
      <Lighting />
      <Floor />
      <OrbitControls
        enablePan={false}
        enableDamping
        dampingFactor={0.05}
        minDistance={2}
        maxDistance={10}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 2}
        target={[0, 0.5, 0]}
      />
      <ScreenshotCapture onReady={handleReady} />
      {children}
    </Canvas>
  );
}
