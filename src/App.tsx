import { Suspense, useCallback, useRef, useState } from 'react';
import { Loader } from '@react-three/drei';
import { ConfigPanel } from './components/ui/ConfigPanel';
import { SceneCanvas } from './components/scene/SceneCanvas';
import { ChairPlaceholder } from './components/scene/ChairPlaceholder';
import { ChairModel } from './components/scene/ChairModel';
import { useConfigStore } from './store/useConfigStore';
import { useGLTF } from '@react-three/drei';
import './App.css';

useGLTF.preload('/models/OfficeChair.glb');

function App() {
  const { useRealModel, modelPath } = useConfigStore();

  // Ref на функцию получения canvas — передаётся из SceneCanvas через ScreenshotCapture
  const getCanvasRef = useRef<(() => HTMLCanvasElement) | null>(null);
  const [saving, setSaving] = useState(false);

  const handleScreenshotReady = useCallback(
    (getCanvas: () => HTMLCanvasElement) => {
      getCanvasRef.current = getCanvas;
    },
    []
  );

  const handleSaveScreenshot = useCallback(() => {
    if (!getCanvasRef.current) return;
    setSaving(true);

    // Небольшая задержка, чтобы успел отрендериться текущий кадр
    requestAnimationFrame(() => {
      const canvas = getCanvasRef.current!();
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `chair-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
      setSaving(false);
    });
  }, []);

  return (
    <>
      {/* UI-панель конфигуратора */}
      <ConfigPanel onSaveScreenshot={handleSaveScreenshot} savingScreenshot={saving} />

      {/* 3D Canvas */}
      <div className="scene-wrapper">
        <SceneCanvas onScreenshotReady={handleScreenshotReady}>
          <Suspense fallback={null}>
            {useRealModel && modelPath ? (
              <ChairModel modelPath={modelPath} />
            ) : (
              <ChairPlaceholder />
            )}
          </Suspense>
        </SceneCanvas>
      </div>

      {/* Подсказка по управлению камерой */}
      <div className="camera-hint">
        <span>🖱️ Вращение</span>
        <span>·</span>
        <span>🔍 Зум</span>
        <span>·</span>
        <span>📱 Touch</span>
      </div>

      {/* Прогресс-бар загрузки GLB-моделей */}
      <Loader
        containerStyles={{ background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(8px)' }}
        innerStyles={{ background: '#fff', borderRadius: 4 }}
        barStyles={{ background: '#111', borderRadius: 4 }}
        dataStyles={{ color: '#fff', fontSize: 12, fontFamily: 'system-ui, sans-serif' }}
        dataInterpolation={(p) => `Загрузка модели… ${p.toFixed(0)}%`}
      />
    </>
  );
}

export default App;
