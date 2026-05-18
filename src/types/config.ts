// Типы материалов для сиденья
export type SeatMaterial = 'leather' | 'fabric' | 'velvet';

// Типы стилей ножек
export type LegStyle = 'wooden' | 'metal' | 'chrome';

// Типы высоты спинки
export type BackStyle = 'high' | 'low';

// Состояние конфигуратора
export interface ConfigState {
  // Цвет сиденья (hex-код)
  seatColor: string;
  // Материал сиденья
  seatMaterial: SeatMaterial;
  // Стиль ножек
  legStyle: LegStyle;
  // Цвет ножек (hex-код)
  legColor: string;
  // Цвет базы/каркаса (hex-код)
  baseColor: string;
  // Наличие подлокотников
  armrests: boolean;
  // Высота спинки
  backStyle: BackStyle;
  // Использовать реальную 3D-модель (вместо placeholder)
  useRealModel: boolean;
  // Путь к 3D-модели
  modelPath: string;
}

// Экшены для изменения состояния
export interface ConfigActions {
  setSeatColor: (color: string) => void;
  setSeatMaterial: (material: SeatMaterial) => void;
  setLegStyle: (style: LegStyle) => void;
  setLegColor: (color: string) => void;
  setBaseColor: (color: string) => void;
  toggleArmrests: () => void;
  setBackStyle: (style: BackStyle) => void;
  toggleRealModel: () => void;
  setModelPath: (path: string) => void;
  resetConfig: () => void;
}

// Полный тип стора (state + actions)
export type ConfigStore = ConfigState & ConfigActions;
