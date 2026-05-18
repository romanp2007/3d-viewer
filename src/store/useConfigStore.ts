import { create } from 'zustand';
import type { ConfigStore, SeatMaterial, LegStyle, BackStyle } from '../types/config';

// Дефолтная конфигурация кресла
const DEFAULT_CONFIG = {
  seatColor: '#8B4513',      // Коричневый (имитация кожи)
  seatMaterial: 'leather' as SeatMaterial,
  legStyle: 'wooden' as LegStyle,
  legColor: '#654321',       // Темно-коричневый (дерево)
  baseColor: '#1a1a1a',      // Тёмный (каркас/база)
  armrests: true,
  backStyle: 'high' as BackStyle,
  useRealModel: true,
  modelPath: '/models/OfficeChair.glb',
};

/**
 * Zustand-стор для управления состоянием 3D-конфигуратора кресла
 *
 * Хранит:
 * - Цвет и материал сиденья
 * - Стиль и цвет ножек
 * - Опции: подлокотники, высота спинки
 *
 * Используется для синхронизации UI и 3D-сцены
 */
export const useConfigStore = create<ConfigStore>((set) => ({
  // Начальное состояние
  ...DEFAULT_CONFIG,

  // Экшены для изменения состояния
  setSeatColor: (color: string) => set({ seatColor: color }),

  setSeatMaterial: (material: SeatMaterial) => set({ seatMaterial: material }),

  setLegStyle: (style: LegStyle) => set({ legStyle: style }),

  setLegColor: (color: string) => set({ legColor: color }),

  setBaseColor: (color: string) => set({ baseColor: color }),

  toggleArmrests: () => set((state) => ({ armrests: !state.armrests })),

  setBackStyle: (style: BackStyle) => set({ backStyle: style }),

  toggleRealModel: () => set((state) => ({ useRealModel: !state.useRealModel })),

  setModelPath: (path: string) => set({ modelPath: path }),

  resetConfig: () => set(DEFAULT_CONFIG),
}));
