import { useConfigStore } from '../../store/useConfigStore';

/**
 * Временный компонент кресла из примитивов Three.js
 *
 * Демонстрирует:
 * - Синхронизацию с Zustand-стором
 * - Реактивное изменение материалов и цветов
 * - Базовую структуру кресла (сиденье, спинка, ножки, подлокотники)
 *
 * Будет заменён на настоящую 3D-модель в Этапе 4
 */
export function ChairPlaceholder() {
  const {
    seatColor,
    seatMaterial,
    legStyle,
    legColor,
    armrests,
    backStyle,
  } = useConfigStore();

  // Параметры материала в зависимости от типа
  const getMaterialProps = (material: string) => {
    switch (material) {
      case 'leather':
        return { roughness: 0.4, metalness: 0.0 };
      case 'fabric':
        return { roughness: 0.8, metalness: 0.0 };
      case 'velvet':
        return { roughness: 0.6, metalness: 0.0 };
      default:
        return { roughness: 0.5, metalness: 0.0 };
    }
  };

  const getLegMaterialProps = (style: string) => {
    switch (style) {
      case 'wooden':
        return { roughness: 0.6, metalness: 0.0 };
      case 'metal':
        return { roughness: 0.3, metalness: 0.8 };
      case 'chrome':
        return { roughness: 0.1, metalness: 1.0 };
      default:
        return { roughness: 0.5, metalness: 0.0 };
    }
  };

  const seatMaterialProps = getMaterialProps(seatMaterial);
  const legMaterialProps = getLegMaterialProps(legStyle);
  const backHeight = backStyle === 'high' ? 1.2 : 0.7;

  return (
    <group position={[0, 0, 0]}>
      {/* Сиденье */}
      <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[1, 0.1, 1]} />
        <meshStandardMaterial
          color={seatColor}
          {...seatMaterialProps}
        />
      </mesh>

      {/* Спинка */}
      <mesh position={[0, 0.5 + backHeight / 2, -0.45]} castShadow receiveShadow>
        <boxGeometry args={[1, backHeight, 0.1]} />
        <meshStandardMaterial
          color={seatColor}
          {...seatMaterialProps}
        />
      </mesh>

      {/* Ножки (4 шт) */}
      {[
        [-0.4, 0, -0.4],
        [0.4, 0, -0.4],
        [-0.4, 0, 0.4],
        [0.4, 0, 0.4],
      ].map((pos, i) => (
        <mesh
          key={`leg-${i}`}
          position={[pos[0], pos[1], pos[2]]}
          castShadow
        >
          <cylinderGeometry args={[0.04, 0.04, 0.5, 16]} />
          <meshStandardMaterial
            color={legColor}
            {...legMaterialProps}
          />
        </mesh>
      ))}

      {/* Подлокотники (если включены) */}
      {armrests && (
        <>
          {/* Левый подлокотник */}
          <mesh position={[-0.5, 0.7, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.1, 0.4, 0.8]} />
            <meshStandardMaterial
              color={seatColor}
              {...seatMaterialProps}
            />
          </mesh>

          {/* Правый подлокотник */}
          <mesh position={[0.5, 0.7, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.1, 0.4, 0.8]} />
            <meshStandardMaterial
              color={seatColor}
              {...seatMaterialProps}
            />
          </mesh>
        </>
      )}
    </group>
  );
}
