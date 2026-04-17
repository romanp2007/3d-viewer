import './ToggleOption.css';

interface ToggleOptionProps {
  checked: boolean;
  onChange: () => void;
  label: string;
  description?: string;
}

export function ToggleOption({ checked, onChange, label, description }: ToggleOptionProps) {
  return (
    <button
      className={`toggle-option ${checked ? 'toggle-option--on' : ''}`}
      onClick={onChange}
      role="switch"
      aria-checked={checked}
    >
      <div className="toggle-option__text">
        <span className="toggle-option__label">{label}</span>
        {description && (
          <span className="toggle-option__desc">{description}</span>
        )}
      </div>
      <div className="toggle-option__track">
        <div className="toggle-option__thumb" />
      </div>
    </button>
  );
}
