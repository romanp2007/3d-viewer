import { useConfigStore } from '../../store/useConfigStore';
import { ColorPicker } from './ColorPicker';
import { MaterialSelector } from './MaterialSelector';
import { LegStyleSelector } from './LegStyleSelector';
import { ToggleOption } from './ToggleOption';
import './ConfigPanel.css';

interface ConfigPanelProps {
  onSaveScreenshot?: () => void;
  savingScreenshot?: boolean;
}

export function ConfigPanel({ onSaveScreenshot, savingScreenshot }: ConfigPanelProps) {
  const {
    seatColor,
    seatMaterial,
    legStyle,
    legColor,
    baseColor,
    armrests,
    backStyle,
    setSeatColor,
    setSeatMaterial,
    setLegStyle,
    setLegColor,
    setBaseColor,
    toggleArmrests,
    setBackStyle,
    resetConfig,
  } = useConfigStore();

  return (
    <aside className="config-panel">
      {/* Шапка */}
      <div className="config-panel__header">
        <h1 className="config-panel__title">
          <span className="config-panel__title-icon">🪑</span>
          Конфигуратор
        </h1>
        <p className="config-panel__subtitle">Настройте кресло под себя</p>
      </div>

      {/* Прокручиваемое содержимое */}
      <div className="config-panel__body">

        {/* Секция: Сиденье */}
        <section className="config-section">
          <h2 className="config-section__title">
            <span className="config-section__dot" style={{ background: seatColor }} />
            Сиденье
          </h2>

          <div className="config-section__field">
            <ColorPicker
              label="Цвет"
              value={seatColor}
              onChange={setSeatColor}
            />
          </div>

          <div className="config-section__field">
            <span className="config-section__label">Материал</span>
            <MaterialSelector
              value={seatMaterial}
              onChange={setSeatMaterial}
              activeColor={seatColor}
            />
          </div>

          <div className="config-section__field">
            <ToggleOption
              checked={backStyle === 'high'}
              onChange={() => setBackStyle(backStyle === 'high' ? 'low' : 'high')}
              label="Высокая спинка"
              description={backStyle === 'high' ? 'Полная поддержка спины' : 'Компактный вариант'}
            />
          </div>

          <div className="config-section__field">
            <ToggleOption
              checked={armrests}
              onChange={toggleArmrests}
              label="Подлокотники"
              description={armrests ? 'Включены' : 'Выключены'}
            />
          </div>
        </section>

        <div className="config-divider" />

        {/* Секция: Ножки */}
        <section className="config-section">
          <h2 className="config-section__title">
            <span className="config-section__dot" style={{ background: legColor }} />
            Ножки
          </h2>

          <div className="config-section__field">
            <span className="config-section__label">Стиль</span>
            <LegStyleSelector
              value={legStyle}
              onChange={setLegStyle}
            />
          </div>

          <div className="config-section__field">
            <ColorPicker
              label="Цвет ножек"
              value={legColor}
              onChange={setLegColor}
            />
          </div>

          <div className="config-section__field">
            <ColorPicker
              label="Цвет базы"
              value={baseColor}
              onChange={setBaseColor}
            />
          </div>
        </section>

      </div>

      {/* Футер */}
      <div className="config-panel__footer">
        <button
          className="config-panel__screenshot"
          onClick={onSaveScreenshot}
          disabled={savingScreenshot}
        >
          {savingScreenshot ? '⏳ Сохраняем…' : '📸 Сохранить скриншот'}
        </button>
        <button className="config-panel__reset" onClick={resetConfig}>
          Сбросить настройки
        </button>
      </div>
    </aside>
  );
}
