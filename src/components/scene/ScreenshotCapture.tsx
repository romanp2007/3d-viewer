import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';

/**
 * Невидимый компонент внутри Canvas.
 * Передаёт ссылку на gl.domElement наружу через callback,
 * чтобы ExportButton мог вызвать toDataURL().
 */
export function ScreenshotCapture({
  onReady,
}: {
  onReady: (getCanvas: () => HTMLCanvasElement) => void;
}) {
  const { gl } = useThree();

  useEffect(() => {
    onReady(() => gl.domElement);
  }, [gl, onReady]);

  return null;
}
