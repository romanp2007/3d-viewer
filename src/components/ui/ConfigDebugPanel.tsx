import { useConfigStore } from '../../store/useConfigStore';
import './ConfigDebugPanel.css';

/**
 * Тестовый компонент для проверки работы Zustand-стора
 * Отображает текущее состояние и кнопки для тестирования экшенов
 */
export function ConfigDebugPanel() {
  const {
    seatColor,
    seatMaterial,
    legStyle,
    legColor,
    armrests,
    backStyle,
    setSeatColor,
    setSeatMaterial,
    setLegStyle,
    setLegColor,
    toggleArmrests,
    setBackStyle,
    resetConfig,
  } = useConfigStore();

  return (
    <div className="debug-panel">
      <h2>🔧 Config Store Debug Panel</h2>

      <div className="debug-section">
        <h3>📊 Current State:</h3>
        <pre className="state-display">
          {JSON.stringify(
            {
              seatColor,
              seatMaterial,
              legStyle,
              legColor,
              armrests,
              backStyle,
            },
            null,
            2
          )}
        </pre>
      </div>

      <div className="debug-section">
        <h3>🎨 Seat Options:</h3>
        <div className="controls">
          <label>
            Color:
            <input
              type="color"
              value={seatColor}
              onChange={(e) => setSeatColor(e.target.value)}
            />
            <span className="color-value">{seatColor}</span>
          </label>

          <label>
            Material:
            <select
              value={seatMaterial}
              onChange={(e) => setSeatMaterial(e.target.value as any)}
            >
              <option value="leather">Leather</option>
              <option value="fabric">Fabric</option>
              <option value="velvet">Velvet</option>
            </select>
          </label>
        </div>
      </div>

      <div className="debug-section">
        <h3>🦵 Leg Options:</h3>
        <div className="controls">
          <label>
            Style:
            <select
              value={legStyle}
              onChange={(e) => setLegStyle(e.target.value as any)}
            >
              <option value="wooden">Wooden</option>
              <option value="metal">Metal</option>
              <option value="chrome">Chrome</option>
            </select>
          </label>

          <label>
            Color:
            <input
              type="color"
              value={legColor}
              onChange={(e) => setLegColor(e.target.value)}
            />
            <span className="color-value">{legColor}</span>
          </label>
        </div>
      </div>

      <div className="debug-section">
        <h3>⚙️ Other Options:</h3>
        <div className="controls">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={armrests}
              onChange={toggleArmrests}
            />
            Armrests
          </label>

          <label>
            Back Style:
            <select
              value={backStyle}
              onChange={(e) => setBackStyle(e.target.value as any)}
            >
              <option value="high">High</option>
              <option value="low">Low</option>
            </select>
          </label>
        </div>
      </div>

      <div className="debug-section">
        <button className="reset-button" onClick={resetConfig}>
          🔄 Reset to Default
        </button>
      </div>
    </div>
  );
}
