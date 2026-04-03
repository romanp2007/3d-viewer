import { Environment } from '@react-three/drei';

/**
 * Компонент освещения для 3D-сцены
 *
 * Использует:
 * - Environment map для реалистичных отражений и ambient освещения
 * - Directional light для основного освещения
 * - Ambient light для заполняющего света
 */
export function Lighting() {
  return (
    <>
      {/* HDR Environment map для PBR-материалов и реалистичных отражений */}
      <Environment preset="apartment" />

      {/* Основной направленный свет (имитация солнца/окна) */}
      <directionalLight
        position={[5, 5, 5]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />

      {/* Заполняющий свет (мягкое ambient освещение) */}
      <ambientLight intensity={0.3} />

      {/* Дополнительный свет сбоку для лучшей читаемости формы */}
      <pointLight position={[-5, 3, -5]} intensity={0.5} />
    </>
  );
}
