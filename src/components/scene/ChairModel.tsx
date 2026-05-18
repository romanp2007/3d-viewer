import { useEffect, useMemo, useRef } from 'react';
import { useGLTF } from '@react-three/drei';
import { useConfigStore } from '../../store/useConfigStore';
import * as THREE from 'three';

interface ChairModelProps {
  modelPath: string;
}

const SEAT_PROPS = {
  leather: { roughness: 0.4, metalness: 0.0 },
  fabric:  { roughness: 0.8, metalness: 0.0 },
  velvet:  { roughness: 0.6, metalness: 0.0 },
} as const;

const LEG_PROPS = {
  wooden: { roughness: 0.6, metalness: 0.0 },
  metal:  { roughness: 0.3, metalness: 0.8 },
  chrome: { roughness: 0.1, metalness: 1.0 },
} as const;

// Явное сопоставление мешей для моделей с числовыми именами
const MODEL_MESH_MAP: Record<string, { seat: string[]; legs: string[]; base: string[] }> = {
  '/models/OfficeChair.glb': {
    seat: ['OfficeChair_3'],
    legs: ['OfficeChair_1'],
    base: ['OfficeChair_2'],
  },
};

const isLegMesh = (name: string) =>
  name.includes('leg') || name.includes('frame') || name.includes('base') ||
  name.includes('foot') || name.includes('support') || name.includes('stand') ||
  name.includes('wood') || name.includes('metal') || name.includes('chrome');

const isSeatMesh = (name: string) =>
  name.includes('seat') || name.includes('back') || name.includes('armrest') ||
  name.includes('cushion') || name.includes('pad') || name.includes('body') ||
  name.includes('fabric') || name.includes('cloth') || name.includes('velvet');

function applyToMaterial(
  mat: THREE.Material,
  color: string,
  props: { roughness: number; metalness: number }
) {
  if (mat instanceof THREE.MeshStandardMaterial) {
    mat.color.set(color);
    mat.roughness = props.roughness;
    mat.metalness = props.metalness;
    mat.needsUpdate = true;
  }
}

function classify(
  meshes: THREE.Mesh[],
  modelPath: string
): { seatMeshes: THREE.Mesh[]; legMeshes: THREE.Mesh[]; baseMeshes: THREE.Mesh[]; unclassified: THREE.Mesh[] } {
  const config = MODEL_MESH_MAP[modelPath];
  const seatMeshes: THREE.Mesh[] = [];
  const legMeshes: THREE.Mesh[] = [];
  const baseMeshes: THREE.Mesh[] = [];
  const unclassified: THREE.Mesh[] = [];

  for (const child of meshes) {
    const name = child.name;
    const nameLower = name.toLowerCase();

    if (config) {
      if (config.base?.includes(name)) baseMeshes.push(child);
      else if (config.legs.includes(name)) legMeshes.push(child);
      else if (config.seat.includes(name)) seatMeshes.push(child);
      else unclassified.push(child);
    } else {
      if (isLegMesh(nameLower)) legMeshes.push(child);
      else if (isSeatMesh(nameLower)) seatMeshes.push(child);
      else unclassified.push(child);
    }
  }

  return { seatMeshes, legMeshes, baseMeshes, unclassified };
}

export function ChairModel({ modelPath }: ChairModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { seatColor, seatMaterial, legStyle, legColor, baseColor, armrests } = useConfigStore();
  const { scene } = useGLTF(modelPath);

  const clonedScene = useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    if (!groupRef.current) return;

    const names: string[] = [];
    groupRef.current.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      names.push(child.name || '(unnamed)');

      const toStandard = (m: THREE.Material): THREE.MeshStandardMaterial => {
        if (m instanceof THREE.MeshStandardMaterial) return m.clone();
        const std = new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0.0 });
        if ('color' in m && (m as THREE.MeshBasicMaterial).color) {
          std.color.copy((m as THREE.MeshBasicMaterial).color);
        }
        return std;
      };

      child.material = Array.isArray(child.material)
        ? child.material.map(toStandard)
        : toStandard(child.material);
    });

    console.log('[ChairModel] meshes in', modelPath, ':', names);

    const box = new THREE.Box3().setFromObject(groupRef.current);
    groupRef.current.position.y = -box.min.y;
  }, [clonedScene, modelPath]);

  useEffect(() => {
    if (!groupRef.current) return;

    const seatProps = SEAT_PROPS[seatMaterial];
    const legProps = LEG_PROPS[legStyle];

    const allMeshes: THREE.Mesh[] = [];
    groupRef.current.traverse((child) => {
      if (child instanceof THREE.Mesh) allMeshes.push(child);
    });

    const { seatMeshes, legMeshes, baseMeshes, unclassified } = classify(allMeshes, modelPath);
    const effectiveSeat = seatMeshes.length > 0 ? seatMeshes : unclassified;

    for (const child of effectiveSeat) {
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      mats.forEach(m => applyToMaterial(m, seatColor, seatProps));
      if (child.name.toLowerCase().includes('armrest')) child.visible = armrests;
    }

    for (const child of legMeshes) {
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      mats.forEach(m => applyToMaterial(m, legColor, legProps));
    }

    for (const child of baseMeshes) {
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      mats.forEach(m => applyToMaterial(m, baseColor, legProps));
    }
  }, [seatColor, seatMaterial, legStyle, legColor, baseColor, armrests, modelPath]);

  return (
    <group ref={groupRef}>
      <primitive object={clonedScene} />
    </group>
  );
}

ChairModel.preload = (path: string) => useGLTF.preload(path);
