import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Lighting } from './Lighting';
import { Floor } from './Floor';

/**
 * Главный компонент 3D-сцены
 *
 * Содержит:
 * - Canvas (React Three Fiber) с настройками рендеринга
 * - Камеру с оптимальным FOV и позицией
 * - OrbitControls для вращения (поддерживает touch)
 * - Освещение и пол
 * - Слот для children (модель кресла)
 */
export function SceneCanvas({ children }: { children?: React.ReactNode }) {
  return (
    <Canvas
      camera={{
        position: [3, 2, 5],
        fov: 45,
        near: 0.1,
        far: 100,
      }}
      shadows
      dpr={[1, 2]} // devicePixelRatio clamp для производительности
      gl={{
        antialias: true,
        alpha: true,
      }}
      style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(to bottom, #e0e7ff 0%, #ffffff 100%)',
      }}
    >
      {/* Освещение (Environment + directional + ambient + point) */}
      <Lighting />

      {/* Пол с мягкими тенями */}
      <Floor />

      {/* OrbitControls для вращения камеры (touch-совместимо) */}
      <OrbitControls
        enablePan={false} // Отключаем панорамирование (только вращение и зум)
        enableDamping // Плавное движение с инерцией
        dampingFactor={0.05}
        minDistance={2} // Минимальное приближение
        maxDistance={10} // Максимальное удаление
        minPolarAngle={Math.PI / 6} // Ограничение по вертикали (не даем камере уйти под пол)
        maxPolarAngle={Math.PI / 2}
        target={[0, 0.5, 0]} // Точка фокуса (центр кресла)
      />

      {/* Модель кресла (или другой контент) */}
      {children}
    </Canvas>
  );
}
