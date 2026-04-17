import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Instances, Instance } from '@react-three/drei';
import { MathUtils, Color, MeshStandardMaterial, CylinderGeometry } from 'three';
import type { Mesh, Group } from 'three';
import { useConfigStore } from '../../store/useConfigStore';

const SEAT_MATERIAL_PROPS = {
  leather: { roughness: 0.4, metalness: 0.0 },
  fabric:  { roughness: 0.8, metalness: 0.0 },
  velvet:  { roughness: 0.6, metalness: 0.0 },
} as const;

const LEG_MATERIAL_PROPS = {
  wooden: { roughness: 0.6, metalness: 0.0 },
  metal:  { roughness: 0.3, metalness: 0.8 },
  chrome: { roughness: 0.1, metalness: 1.0 },
} as const;

// Скорость lerp-интерполяции
const LERP_SPEED = 0.08;

// Позиции ножек [x, z]
const LEG_POSITIONS: [number, number][] = [
  [-0.4, -0.4],
  [ 0.4, -0.4],
  [-0.4,  0.4],
  [ 0.4,  0.4],
];

/**
 * Кресло из примитивов Three.js с плавными анимациями переходов.
 *
 * Оптимизации:
 * - Общие материалы через useMemo (один draw call для сиденья + спинки + подлокотников)
 * - Instancing для ножек через <Instances> из drei (один draw call на 4 ножки)
 * - Плавный fade-in при монтировании через scale lerp в useFrame
 */
export function ChairPlaceholder() {
  const { seatColor, seatMaterial, legStyle, legColor, armrests, backStyle } =
    useConfigStore();

  // Разделяемые материалы — создаются один раз, обновляются imperatively в useFrame
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const seatMat = useMemo(() => new MeshStandardMaterial({
    color: new Color(seatColor),
    roughness: SEAT_MATERIAL_PROPS[seatMaterial].roughness,
    metalness: SEAT_MATERIAL_PROPS[seatMaterial].metalness,
  }), []);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const legMat = useMemo(() => new MeshStandardMaterial({
    color: new Color(legColor),
    roughness: LEG_MATERIAL_PROPS[legStyle].roughness,
    metalness: LEG_MATERIAL_PROPS[legStyle].metalness,
  }), []);

  const legGeo = useMemo(() => new CylinderGeometry(0.04, 0.04, 0.5, 16), []);

  // Refs на mesh'и для анимации геометрии
  const backMeshRef   = useRef<Mesh>(null);
  const armLeftRef    = useRef<Mesh>(null);
  const armRightRef   = useRef<Mesh>(null);
  const chairGroupRef = useRef<Group>(null);

  // Кэш целевых цветов — не пересоздаются каждый кадр
  const targetSeatColor = useRef(new Color(seatColor));
  const targetLegColor  = useRef(new Color(legColor));

  // Освобождаем ресурсы GPU при размонтировании
  useEffect(() => {
    return () => {
      seatMat.dispose();
      legMat.dispose();
      legGeo.dispose();
    };
  }, [seatMat, legMat, legGeo]);

  useFrame(() => {
    targetSeatColor.current.set(seatColor);
    targetLegColor.current.set(legColor);

    const seatProps = SEAT_MATERIAL_PROPS[seatMaterial];
    const legProps  = LEG_MATERIAL_PROPS[legStyle];

    // ── Общий материал сиденья / спинки / подлокотников ──────────────
    seatMat.color.lerp(targetSeatColor.current, LERP_SPEED);
    seatMat.roughness = MathUtils.lerp(seatMat.roughness, seatProps.roughness, LERP_SPEED);
    seatMat.metalness = MathUtils.lerp(seatMat.metalness, seatProps.metalness, LERP_SPEED);
    seatMat.needsUpdate = true;

    // ── Общий материал ножек ──────────────────────────────────────────
    legMat.color.lerp(targetLegColor.current, LERP_SPEED);
    legMat.roughness = MathUtils.lerp(legMat.roughness, legProps.roughness, LERP_SPEED);
    legMat.metalness = MathUtils.lerp(legMat.metalness, legProps.metalness, LERP_SPEED);
    legMat.needsUpdate = true;

    // ── Высота спинки (анимация через scale.y) ────────────────────────
    const back = backMeshRef.current;
    if (back) {
      const targetScaleY = backStyle === 'high' ? 1.2 : 0.7;
      back.scale.y = MathUtils.lerp(back.scale.y, targetScaleY, LERP_SPEED);
      back.position.y = MathUtils.lerp(back.position.y, 0.5 + targetScaleY / 2, LERP_SPEED);
    }

    // ── Подлокотники (плавное появление/исчезновение) ─────────────────
    const targetArmScale = armrests ? 1 : 0.001;
    for (const armRef of [armLeftRef, armRightRef]) {
      const arm = armRef.current;
      if (arm) {
        const s = MathUtils.lerp(arm.scale.x, targetArmScale, LERP_SPEED * 1.5);
        arm.scale.setScalar(s);
      }
    }

    // ── Fade-in при появлении (scale 0 → 1) ──────────────────────────
    const group = chairGroupRef.current;
    if (group && group.scale.x < 0.999) {
      const s = MathUtils.lerp(group.scale.x, 1, 0.05);
      group.scale.setScalar(s);
    }
  });

  return (
    <group ref={chairGroupRef} position={[0, -1, 0]} scale={0.01}>

      {/* Сиденье */}
      <mesh position={[0, 1.5, 0]} castShadow receiveShadow material={seatMat}>
        <boxGeometry args={[1, 0.1, 1]} />
      </mesh>

      {/* Спинка — scale.y анимируется в useFrame */}
      <mesh
        ref={backMeshRef}
        position={[0, 0.5 + 1.2 / 2, -0.45]}
        castShadow
        receiveShadow
        scale={[1, 1.2, 1]}
        material={seatMat}
      >
        <boxGeometry args={[1, 1, 0.1]} />
      </mesh>

      {/* Ножки — instancing: 4 цилиндра за один draw call */}
      <Instances geometry={legGeo} material={legMat} castShadow>
        {LEG_POSITIONS.map(([x, z], i) => (
          <Instance key={i} position={[x, 1.25, z]} />
        ))}
      </Instances>

      {/* Левый подлокотник */}
      <mesh
        ref={armLeftRef}
        position={[-0.55, 1.7, 0]}
        castShadow
        receiveShadow
        scale={[armrests ? 1 : 0.001, armrests ? 1 : 0.001, armrests ? 1 : 0.001]}
        material={seatMat}
      >
        <boxGeometry args={[0.1, 0.08, 0.8]} />
      </mesh>

      {/* Правый подлокотник */}
      <mesh
        ref={armRightRef}
        position={[0.55, 1.7, 0]}
        castShadow
        receiveShadow
        scale={[armrests ? 1 : 0.001, armrests ? 1 : 0.001, armrests ? 1 : 0.001]}
        material={seatMat}
      >
        <boxGeometry args={[0.1, 0.08, 0.8]} />
      </mesh>

    </group>
  );
}
