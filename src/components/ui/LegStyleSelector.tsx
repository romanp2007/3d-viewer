import type { LegStyle } from '../../types/config';
import './LegStyleSelector.css';

const LEG_STYLES: { value: LegStyle; label: string; icon: string; description: string }[] = [
  { value: 'wooden', label: 'Дерево',  icon: '🪵', description: 'Натуральное дерево' },
  { value: 'metal',  label: 'Металл',  icon: '⚙️', description: 'Матовый металл' },
  { value: 'chrome', label: 'Хром',    icon: '✨', description: 'Полированный хром' },
];

interface LegStyleSelectorProps {
  value: LegStyle;
  onChange: (style: LegStyle) => void;
}

export function LegStyleSelector({ value, onChange }: LegStyleSelectorProps) {
  return (
    <div className="leg-selector">
      {LEG_STYLES.map((style) => (
        <button
          key={style.value}
          className={`leg-card ${value === style.value ? 'leg-card--active' : ''}`}
          onClick={() => onChange(style.value)}
        >
          <span className="leg-card__icon">{style.icon}</span>
          <div className="leg-card__info">
            <span className="leg-card__name">{style.label}</span>
            <span className="leg-card__desc">{style.description}</span>
          </div>
          {value === style.value && <span className="leg-card__check">✓</span>}
        </button>
      ))}
    </div>
  );
}
