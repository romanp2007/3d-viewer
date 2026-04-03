import { ConfigDebugPanel } from './components/ui/ConfigDebugPanel'
import './App.css'

function App() {
  return (
    <>
      <ConfigDebugPanel />
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        flexDirection: 'column',
        gap: '20px',
        textAlign: 'center',
        padding: '20px'
      }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 700 }}>
          3D Chair Configurator
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#666', maxWidth: '600px' }}>
          <strong>Этап 2 завершён:</strong> Zustand-стор создан и работает!
        </p>
        <p style={{ fontSize: '1rem', color: '#888' }}>
          Используйте панель слева для тестирования управления состоянием.
          <br />
          Следующий этап: создание 3D-сцены с React Three Fiber.
        </p>
      </div>
    </>
  )
}

export default App
