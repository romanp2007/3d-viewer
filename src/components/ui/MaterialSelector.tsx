import type { SeatMaterial } from '../../types/config';
import './MaterialSelector.css';

const MATERIALS: { value: SeatMaterial; label: string; description: string; roughness: number }[] = [
  { value: 'leather', label: 'Кожа',   description: 'Гладкая, блестящая', roughness: 0.4 },
  { value: 'fabric',  label: 'Ткань',  description: 'Матовая, мягкая',    roughness: 0.8 },
  { value: 'velvet',  label: 'Велюр',  description: 'Бархатистая',        roughness: 0.6 },
];

interface MaterialSelectorProps {
  value: SeatMaterial;
  onChange: (material: SeatMaterial) => void;
  activeColor: string;
}

export function MaterialSelector({ value, onChange, activeColor }: MaterialSelectorProps) {
  return (
    <div className="material-selector">
      {MATERIALS.map((mat) => (
        <button
          key={mat.value}
          className={`material-card ${value === mat.value ? 'material-card--active' : ''}`}
          onClick={() => onChange(mat.value)}
        >
          {/* Превью материала */}
          <div
            className="material-card__preview"
            style={{
              background: activeColor,
              boxShadow: `inset 0 0 0 1000px rgba(0,0,0,${0.05 + (1 - mat.roughness) * 0.12})`,
              filter: `contrast(${1 + (1 - mat.roughness) * 0.2})`,
            }}
          />
          <div className="material-card__info">
            <span className="material-card__name">{mat.label}</span>
            <span className="material-card__desc">{mat.description}</span>
          </div>
        </button>
      ))}
    </div>
  );
}
