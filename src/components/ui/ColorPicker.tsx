import './ColorPicker.css';

const PRESET_COLORS = [
  // Нейтральные
  '#1a1a1a', '#4a4a4a', '#8a8a8a', '#d4d4d4', '#ffffff',
  // Тёплые
  '#8B4513', '#A0522D', '#CD853F', '#D2691E', '#F4A460',
  // Холодные
  '#1B3A6B', '#2E5FA3', '#4A90D9', '#7EC8E3', '#B8D9F0',
  // Акцентные
  '#2D4A1E', '#4A7C3F', '#C0392B', '#922B21', '#8E44AD',
];

interface ColorPickerProps {
  value: string;
  onChange: (color: string) => void;
  label: string;
}

export function ColorPicker({ value, onChange, label }: ColorPickerProps) {
  return (
    <div className="color-picker">
      <div className="color-picker__header">
        <span className="color-picker__label">{label}</span>
        <div className="color-picker__current">
          <div
            className="color-picker__swatch-active"
            style={{ background: value }}
          />
          <span className="color-picker__hex">{value.toUpperCase()}</span>
        </div>
      </div>

      <div className="color-picker__presets">
        {PRESET_COLORS.map((color) => (
          <button
            key={color}
            className={`color-picker__swatch ${value === color ? 'color-picker__swatch--active' : ''}`}
            style={{ background: color }}
            onClick={() => onChange(color)}
            title={color}
            aria-label={`Выбрать цвет ${color}`}
          />
        ))}

        {/* Произвольный цвет */}
        <label className="color-picker__custom" title="Выбрать произвольный цвет">
          <span>+</span>
          <input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
        </label>
      </div>
    </div>
  );
}
