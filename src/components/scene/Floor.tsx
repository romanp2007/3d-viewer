import { ContactShadows } from '@react-three/drei';

/**
 * Компонент пола с мягкими тенями
 *
 * Использует ContactShadows из drei для создания реалистичных мягких теней
 * без необходимости настройки традиционных shadow maps
 */
export function Floor() {
  return (
    <>
      {/* Плоскость пола */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial
          color="#f5f5f5"
          roughness={0.9}
          metalness={0.1}
        />
      </mesh>

      {/* Мягкие контактные тени (более реалистичные, чем обычные shadow maps) */}
      <ContactShadows
        position={[0, -0.99, 0]}
        opacity={0.4}
        scale={10}
        blur={2}
        far={4}
        resolution={256}
        color="#000000"
      />
    </>
  );
}
