import { Suspense } from 'react';
import { ConfigDebugPanel } from './components/ui/ConfigDebugPanel';
import { SceneCanvas } from './components/scene/SceneCanvas';
import { ChairPlaceholder } from './components/scene/ChairPlaceholder';
import './App.css';

function App() {
  return (
    <>
      {/* Debug панель (слева) */}
      <ConfigDebugPanel />

      {/* 3D Canvas (на весь экран) */}
      <div style={{ width: '100vw', height: '100vh' }}>
        <SceneCanvas>
          <Suspense fallback={null}>
            <ChairPlaceholder />
          </Suspense>
        </SceneCanvas>
      </div>

      {/* Инструкции (правый нижний угол) */}
      <div
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          background: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(10px)',
          padding: '16px 20px',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
          maxWidth: '300px',
          fontSize: '13px',
          color: '#666',
        }}
      >
        <strong style={{ color: '#333' }}>💡 Управление:</strong>
        <br />
        🖱️ Вращение: левая кнопка мыши
        <br />
        🔍 Зум: колёсико мыши
        <br />
        📱 Touch: работает на мобильных
      </div>
    </>
  );
}

export default App;
