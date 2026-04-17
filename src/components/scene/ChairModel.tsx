import { useEffect, useRef } from 'react';
import { useGLTF } from '@react-three/drei';
import { useConfigStore } from '../../store/useConfigStore';
import * as THREE from 'three';

interface ChairModelProps {
  modelPath: string;
}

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

/**
 * Компонент реальной 3D-модели кресла (GLB).
 *
 * Именование mesh'ей в модели:
 * - Сиденье/спинка/подлокотники: "seat", "back", "armrest", "cushion"
 * - Ножки/каркас: "leg", "legs", "frame", "base"
 */
export function ChairModel({ modelPath }: ChairModelProps) {
  const groupRef = useRef<THREE.Group>(null);

  const { seatColor, seatMaterial, legStyle, legColor, armrests } = useConfigStore();

  const { scene } = useGLTF(modelPath);

  useEffect(() => {
    if (!groupRef.current) return;

    const seatProps = SEAT_MATERIAL_PROPS[seatMaterial];
    const legProps = LEG_MATERIAL_PROPS[legStyle];

    groupRef.current.traverse((child) => {
      if (!(child instanceof THREE.Mesh) || !child.material) return;

      const name = child.name.toLowerCase();

      if (
        name.includes('seat') ||
        name.includes('back') ||
        name.includes('armrest') ||
        name.includes('cushion')
      ) {
        if (child.material instanceof THREE.MeshStandardMaterial) {
          child.material.color.set(seatColor);
          child.material.roughness = seatProps.roughness;
          child.material.metalness = seatProps.metalness;
          child.material.needsUpdate = true;
        }
        if (name.includes('armrest')) {
          child.visible = armrests;
        }
      } else if (
        name.includes('leg') ||
        name.includes('frame') ||
        name.includes('base')
      ) {
        if (child.material instanceof THREE.MeshStandardMaterial) {
          child.material.color.set(legColor);
          child.material.roughness = legProps.roughness;
          child.material.metalness = legProps.metalness;
          child.material.needsUpdate = true;
        }
      }
    });
  }, [scene, seatColor, seatMaterial, legStyle, legColor, armrests]);

  return (
    <group ref={groupRef}>
      <primitive object={scene} />
    </group>
  );
}

ChairModel.preload = (path: string) => useGLTF.preload(path);
