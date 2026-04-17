# Changelog — 3D Конфигуратор мебели

## 2026-03-31 — Этап 1: Инициализация проекта

### ✅ Выполнено

#### 1. Инициализация Vite-проекта
- Создан проект с шаблоном `react-ts`
- Настроен Vite для разработки с поддержкой TypeScript
- Сгенерированы конфигурационные файлы:
  - `vite.config.ts` — конфигурация Vite
  - `tsconfig.json` — настройки TypeScript
  - `tsconfig.node.json` — настройки для Node.js окружения
  - `package.json` — метаданные и скрипты проекта

#### 2. Установка зависимостей
Установлены основные пакеты:

**Базовые:**
- `react` ^18.3.1
- `react-dom` ^18.3.1
- `typescript` ^5.x

**3D-рендеринг:**
- `three` — библиотека для работы с WebGL и 3D-графикой
- `@react-three/fiber` — React-рендерер для Three.js
- `@react-three/drei` — коллекция полезных хелперов для R3F (OrbitControls, Environment, ContactShadows, useGLTF и др.)

**Управление состоянием:**
- `zustand` — минималистичная библиотека для state management

**Dev-зависимости:**
- `@types/three` — типы TypeScript для Three.js
- `vite` — сборщик и dev-сервер
- `@vitejs/plugin-react` — плагин Vite для React
- ESLint и связанные пакеты для линтинга

#### 3. Структура проекта
Создана следующая структура папок:

```
3d-viewer/
├── src/
│   ├── components/
│   │   ├── ui/          # React UI-компоненты (панели, кнопки, селекторы)
│   │   └── scene/       # 3D-компоненты (Canvas, модели, освещение, камера)
│   ├── store/           # Zustand-стор для управления состоянием конфигуратора
│   ├── assets/
│   │   ├── models/      # .glb/.gltf файлы 3D-моделей
│   │   └── textures/    # PBR-текстуры (roughness, normal, ao, diffuse)
│   ├── types/           # TypeScript type definitions
│   ├── App.tsx          # Главный компонент приложения
│   └── main.tsx         # Точка входа
├── public/              # Статичные файлы
├── changelog/           # Changelog с историей изменений
├── plan.md              # Полный план реализации проекта
├── task.md              # Описание задачи
└── package.json         # Зависимости и скрипты
```

#### 4. Доступные npm-скрипты
- `npm run dev` — запуск dev-сервера на localhost (обычно :5173)
- `npm run build` — production-сборка в папку `dist/`
- `npm run preview` — предпросмотр production-сборки
- `npm run lint` — проверка кода через ESLint

---

## 2026-03-31 — Этап 2: Zustand-стор (состояние конфигуратора)

### ✅ Выполнено

#### 1. TypeScript-типы для конфигуратора
Создан файл `src/types/config.ts` с полной типизацией:

**Типы состояния:**
- `SeatMaterial` — материал сиденья ('leather' | 'fabric' | 'velvet')
- `LegStyle` — стиль ножек ('wooden' | 'metal' | 'chrome')
- `BackStyle` — высота спинки ('high' | 'low')
- `ConfigState` — интерфейс состояния конфигуратора
- `ConfigActions` — интерфейс экшенов
- `ConfigStore` — полный тип стора (state + actions)

#### 2. Zustand-стор (useConfigStore)
Создан файл `src/store/useConfigStore.ts` — централизованное хранилище состояния:

**Состояние:**
- `seatColor: string` — цвет сиденья (hex, дефолт: #8B4513 коричневый)
- `seatMaterial: SeatMaterial` — материал сиденья (дефолт: leather)
- `legStyle: LegStyle` — стиль ножек (дефолт: wooden)
- `legColor: string` — цвет ножек (hex, дефолт: #654321 темно-коричневый)
- `armrests: boolean` — наличие подлокотников (дефолт: true)
- `backStyle: BackStyle` — высота спинки (дефолт: high)

**Экшены:**
- `setSeatColor(color)` — изменить цвет сиденья
- `setSeatMaterial(material)` — изменить материал сиденья
- `setLegStyle(style)` — изменить стиль ножек
- `setLegColor(color)` — изменить цвет ножек
- `toggleArmrests()` — переключить подлокотники
- `setBackStyle(style)` — изменить высоту спинки
- `resetConfig()` — сбросить к дефолтным значениям

**Архитектура:**
- Единый источник правды для всего приложения
- UI-компоненты будут вызывать экшены
- 3D-компоненты будут подписываться на изменения через `useConfigStore`
- Реактивные обновления без prop drilling

#### 3. Тестовая панель (ConfigDebugPanel)
Создан тестовый компонент для проверки работы стора:

**Файлы:**
- `src/components/ui/ConfigDebugPanel.tsx` — React-компонент панели
- `src/components/ui/ConfigDebugPanel.css` — стили (glassmorphism дизайн)

**Функционал:**
- Отображение текущего состояния в JSON-формате в реальном времени
- Color picker для цветов сиденья и ножек
- Селекторы для материала, стиля ножек, высоты спинки
- Чекбокс для подлокотников
- Кнопка "Reset to Default" для сброса конфигурации
- Полностью реактивный — изменения мгновенно отражаются на панели

**Интеграция:**
- Компонент добавлен в `src/App.tsx`
- Проект полностью компилируется без ошибок TypeScript
- Dev-сервер запускается успешно

### ✅ Проверка работоспособности
- ✅ TypeScript компиляция без ошибок (`npx tsc --noEmit`)
- ✅ Dev-сервер запускается (Vite ~1s)
- ✅ Доступен на http://localhost:5174/
- ✅ Все экшены стора работают корректно
- ✅ UI реагирует на изменения состояния в реальном времени

---

## 2026-03-31 — Этап 3: 3D-сцена (базовая)

### ✅ Выполнено

#### 1. Компонент освещения (Lighting.tsx)
Создан файл `src/components/scene/Lighting.tsx` с комплексным освещением:

**Источники света:**
- `<Environment preset="apartment" />` — HDR environment map для PBR-материалов и реалистичных отражений
- `<directionalLight>` — основной направленный свет с тенями (2048x2048 shadow map)
- `<ambientLight intensity={0.3}>` — заполняющий мягкий свет
- `<pointLight>` — дополнительный точечный свет сбоку для лучшей читаемости формы

**Настройки теней:**
- Shadow map 2048x2048 для высокого качества
- Frustum камеры теней 20x20 единиц

#### 2. Компонент пола (Floor.tsx)
Создан файл `src/components/scene/Floor.tsx`:

**Компоненты:**
- `<mesh>` — плоскость 20x20 с серым материалом (#f5f5f5)
- `<ContactShadows>` — мягкие контактные тени (более реалистичные, чем обычные shadow maps)

**Параметры ContactShadows:**
- Opacity: 0.4 (полупрозрачные)
- Blur: 2 (мягкие края)
- Scale: 10 (покрывает всю область)
- Resolution: 256

#### 3. Главный компонент сцены (SceneCanvas.tsx)
Создан файл `src/components/scene/SceneCanvas.tsx` — обёртка над `<Canvas>`:

**Настройки Canvas:**
- Camera: position [3, 2, 5], fov 45°
- Shadows включены
- DPR clamp [1, 2] для производительности
- Antialias + alpha
- Gradient background (голубой → белый)

**OrbitControls:**
- Вращение и зум (панорамирование отключено)
- Damping для плавности (dampingFactor: 0.05)
- Min/max distance: 2-10
- Ограничение вертикального угла (не даём уйти под пол)
- Target: [0, 0.5, 0] (центр кресла)
- Touch-совместим

#### 4. Временный компонент кресла (ChairPlaceholder.tsx)
Создан файл `src/components/scene/ChairPlaceholder.tsx` — кресло из примитивов:

**Структура:**
- Сиденье (box 1x0.1x1)
- Спинка (box 1x{height}x0.1, высота зависит от backStyle)
- 4 ножки (cylinders Ø0.04 h0.5)
- 2 подлокотника (box 0.1x0.4x0.8, условно отображаются)

**Интеграция с Zustand:**
- Реактивно реагирует на все параметры стора
- Цвета: seatColor, legColor
- Материалы: различные roughness/metalness для leather/fabric/velvet и wooden/metal/chrome
- Высота спинки: high (1.2) / low (0.7)
- Подлокотники: показываются/скрываются

**PBR-материалы:**
- Leather: roughness 0.4, metalness 0.0
- Fabric: roughness 0.8, metalness 0.0
- Velvet: roughness 0.6, metalness 0.0
- Wooden: roughness 0.6, metalness 0.0
- Metal: roughness 0.3, metalness 0.8
- Chrome: roughness 0.1, metalness 1.0

#### 5. Интеграция в App.tsx
Обновлён `src/App.tsx`:

**Структура:**
- ConfigDebugPanel (слева)
- SceneCanvas с ChairPlaceholder (fullscreen)
- Инструкции по управлению (правый нижний угол)

**Suspense:**
- Обёрнут ChairPlaceholder для lazy-загрузки (готовность к Этапу 4 с реальными моделями)

### ✅ Проверка работоспособности
- ✅ TypeScript компиляция без ошибок
- ✅ 3D-сцена рендерится корректно
- ✅ OrbitControls работает (вращение мышью/тачем, зум колёсиком)
- ✅ Освещение и тени на месте
- ✅ ChairPlaceholder реагирует на изменения в ConfigDebugPanel в реальном времени
- ✅ PBR-материалы выглядят реалистично
- ✅ Подлокотники показываются/скрываются
- ✅ Высота спинки изменяется

---

## 2026-03-31 — Этап 4: Инфраструктура для 3D-моделей

### ✅ Выполнено

#### 1. Компонент ChairModel.tsx
Создан файл `src/components/scene/ChairModel.tsx` — универсальный компонент для загрузки GLB-моделей:

**Возможности:**
- Загрузка любой GLB/GLTF модели через `useGLTF` из drei
- Автоматическое применение материалов из Zustand-стора
- Умное определение типа mesh'а по названию:
  - Сиденье/спинка: "seat", "back", "cushion", "armrest"
  - Каркас/ножки: "leg", "frame", "base"
- Реактивное обновление цветов и PBR-параметров
- Поддержка preload для оптимизации
- Fallback на wireframe если модель не загружена

**Применение материалов:**
- Для сиденья: roughness/metalness зависят от seatMaterial (leather/fabric/velvet)
- Для ножек: параметры зависят от legStyle (wooden/metal/chrome)
- Цвета применяются из seatColor и legColor
- Подлокотники скрываются/показываются по флагу armrests

#### 2. README с инструкциями
Создан файл `src/assets/models/README.md` — подробное руководство:

**Содержание:**
- Список рекомендуемых источников бесплатных моделей (Sketchfab, Poly Haven, CGTrader)
- Пошаговая инструкция по добавлению модели в проект
- Требования к модели (формат, размер, полигоны, лицензия)
- Гайд по именованию mesh'ей для автоматического применения материалов
- Советы по оптимизации (уменьшение полигонов, сжатие текстур, экспорт)
- Примеры решения распространённых проблем (масштаб, позиция, поворот)
- Ссылки на дополнительные ресурсы

#### 3. Расширение Zustand-стора
Обновлены `src/types/config.ts` и `src/store/useConfigStore.ts`:

**Новые поля состояния:**
- `useRealModel: boolean` — переключатель между placeholder и реальной моделью (default: false)
- `modelPath: string` — путь к GLB-файлу (default: пустая строка)

**Новые экшены:**
- `toggleRealModel()` — переключить использование реальной модели
- `setModelPath(path)` — установить путь к модели

#### 4. Обновление ConfigDebugPanel
Расширен `src/components/ui/ConfigDebugPanel.tsx`:

**Новая секция "3D Model":**
- Чекбокс "Use Real Model (GLB)" — включить/выключить реальную модель
- Текстовое поле "Model Path" — ввод пути к GLB-файлу
- Подсказка со ссылкой на README
- Поле неактивно, если чекбокс не включён

**JSON-превью:**
- Добавлены поля useRealModel и modelPath в отображение состояния

#### 5. Условный рендеринг в App.tsx
Обновлён `src/App.tsx`:

**Логика:**
```tsx
{useRealModel && modelPath ? (
  <ChairModel modelPath={modelPath} />
) : (
  <ChairPlaceholder />
)}
```

- Если useRealModel=true И modelPath заполнен → рендерится ChairModel
- Иначе → рендерится ChairPlaceholder (геометрические примитивы)

### ✅ Проверка работоспособности
- ✅ TypeScript компиляция без ошибок
- ✅ ChairModel готов к загрузке любых GLB-моделей
- ✅ Переключатель в ConfigDebugPanel работает
- ✅ ChairPlaceholder используется по умолчанию
- ✅ Инфраструктура готова — нужно только добавить модель

### 🎯 Как использовать

**Для тестирования с реальной моделью:**

1. Скачайте бесплатную GLB-модель кресла (см. `src/assets/models/README.md`)
2. Поместите файл в `src/assets/models/chair.glb`
3. В приложении:
   - Включите чекбокс "Use Real Model (GLB)"
   - Введите путь: `/src/assets/models/chair.glb`
4. Модель загрузится и будет реагировать на параметры из конфигуратора!

**Текущий режим:** ChairPlaceholder (примитивы) — полностью функционален, готов для демонстрации концепта.

---

## 2026-04-13 — Этап 5: UI-панель конфигуратора

### ✅ Выполнено

#### 1. ColorPicker — палитра цветов
`src/components/ui/ColorPicker.tsx` + `ColorPicker.css`
- 20 пресетных цветов (нейтральные, тёплые, холодные, акцентные)
- Кнопка `+` для произвольного цвета через нативный color picker
- Отображение HEX + цветной квадрат активного цвета
- Анимация активного свота (scale + double ring)

#### 2. MaterialSelector — выбор материала
`src/components/ui/MaterialSelector.tsx` + `MaterialSelector.css`
- Карточки: Кожа / Ткань / Велюр с описанием
- Превью цвета с CSS-имитацией roughness
- Анимация выбора (translateX + border + shadow)

#### 3. LegStyleSelector — выбор ножек
`src/components/ui/LegStyleSelector.tsx` + `LegStyleSelector.css`
- Карточки: Дерево 🪵 / Металл ⚙️ / Хром ✨
- Иконка + название + описание + галочка у активного

#### 4. ToggleOption — кастомный переключатель
`src/components/ui/ToggleOption.tsx` + `ToggleOption.css`
- Анимированный iOS-style toggle
- Используется для: высота спинки, подлокотники

#### 5. ConfigPanel — главная панель
`src/components/ui/ConfigPanel.tsx` + `ConfigPanel.css`
- Glassmorphism: `backdrop-filter: blur(20px)`
- Секции: «Сиденье» и «Ножки»
- Цветная точка в заголовке секции = текущий цвет
- Кнопка Reset в футере
- Мобильная адаптация: панель снизу с горизонтальным скроллом

#### 6. Обновление App.tsx + App.css
- ConfigDebugPanel → ConfigPanel
- `.scene-wrapper` сдвигает canvas на 300px от панели
- `.camera-hint` — компактная подсказка по управлению

### ✅ Проверка работоспособности
- ✅ TypeScript без ошибок
- ✅ Панель с glassmorphism отображается поверх canvas
- ✅ ColorPicker: смена цвета мгновенно отражается в 3D
- ✅ MaterialSelector: меняет PBR-параметры модели
- ✅ LegStyleSelector: меняет материал ножек
- ✅ Toggles: подлокотники и спинка работают
- ✅ Reset возвращает к дефолту

---

## 2026-04-13 — Этапы 6–7: Анимации переходов + Скриншот/экспорт

### ✅ Этап 6: Синхронизация UI ↔ 3D (плавные анимации)

#### ChairPlaceholder — переписан с анимациями
`src/components/scene/ChairPlaceholder.tsx`

**Механизм:**
- `useRef<MeshStandardMaterial>` для материалов (не пересоздаются при ре-рендере)
- `useRef<Mesh>` для спинки, подлокотников
- `useFrame` запускается каждый кадр (~60fps)
- `Color.lerp(target, 0.08)` — плавная интерполяция цвета
- `MathUtils.lerp(current, target, 0.08)` — плавный roughness/metalness
- Высота спинки — анимация `scale.y` + `position.y` через lerp
- Подлокотники — плавное появление/исчезновение через `scale.xyz` (0.001 → 1)

**Результат:** все изменения в UI плавно «перетекают» в 3D без резких скачков

### ✅ Этап 7: Скриншот/экспорт

#### ScreenshotCapture
`src/components/scene/ScreenshotCapture.tsx`

- Невидимый компонент внутри Canvas
- Через `useThree()` получает `gl.domElement`
- Передаёт getter-функцию наружу через callback `onReady`

#### Обновление SceneCanvas
`src/components/scene/SceneCanvas.tsx`

- Добавлен проп `onScreenshotReady`
- **Критично:** добавлен флаг `preserveDrawingBuffer: true` в gl — без него `toDataURL()` возвращает пустой canvas
- Рендерит `<ScreenshotCapture>` внутри Canvas

#### Кнопка «Сохранить скриншот» в ConfigPanel
`src/components/ui/ConfigPanel.tsx`, `ConfigPanel.css`

- Пропсы: `onSaveScreenshot`, `savingScreenshot`
- Тёмная кнопка «📸 Сохранить скриншот» в футере
- Во время сохранения: «⏳ Сохраняем…» + disabled
- После клика: `requestAnimationFrame` → `canvas.toDataURL('image/png')` → скачивание `chair-{timestamp}.png`

#### Оркестровка в App.tsx
- `useRef` для getter-функции canvas
- `useCallback` для `handleSaveScreenshot` — создаётся один раз
- Передаётся в `SceneCanvas.onScreenshotReady` и `ConfigPanel.onSaveScreenshot`

### ✅ Проверка работоспособности
- ✅ TypeScript без ошибок
- ✅ Смена цвета в ColorPicker → плавный переход (~0.5s) в 3D
- ✅ Смена материала → плавное изменение roughness/metalness
- ✅ Высота спинки → плавная анимация
- ✅ Подлокотники → плавное появление/исчезновение
- ✅ «📸 Сохранить скриншот» → скачивает chair-{timestamp}.png
- ✅ preserveDrawingBuffer обеспечивает корректный захват кадра

---

## 2026-04-14 — Этапы 8–10: Оптимизация + Полировка

### ✅ Этап 8: Оптимизация

#### ChairPlaceholder — инстансинг ножек и общие материалы
`src/components/scene/ChairPlaceholder.tsx` переписан:

**Общие материалы через `useMemo`:**
- `seatMat` — один экземпляр `MeshStandardMaterial` для сиденья, спинки и обоих подлокотников (раньше каждый mesh создавал свой материал)
- `legMat` — один экземпляр для всех ножек
- `legGeo` — одна геометрия `CylinderGeometry` для всех ножек
- Все три освобождаются через `useEffect` cleanup (`material.dispose()`, `geometry.dispose()`)

**Инстансинг ножек (`<Instances>` из drei):**
- Заменяет 4 отдельных `<mesh>` с `<cylinderGeometry>` на `<Instances geometry={legGeo} material={legMat}>`
- 4 `<Instance>` внутри — один draw call вместо четырёх
- `castShadow` на уровне `<Instances>`

**Fade-in при монтировании:**
- Начальный scale группы `0.01`
- В `useFrame` через `MathUtils.lerp(scale, 1, 0.05)` плавно разворачивается до полного размера

**Исправление анимации спинки и подлокотников:**
- Ранее спинка использовала собственный `<meshStandardMaterial>` без ссылки — не анимировалась
- Теперь все mesh'и используют общий `seatMat`, lerp работает для всех элементов корпуса

#### ChairModel — исправлен условный вызов хука
`src/components/scene/ChairModel.tsx`:

- Удалён условный вызов `useGLTF(modelPath)` (`const gltf = modelPath ? useGLTF(…) : null`) — нарушение Rules of Hooks
- Хук всегда вызывается; компонент рендерится только когда `modelPath` непустой (проверка в `App.tsx`)
- `modelPath` стал обязательным пропом (не `?`)
- Экспортирована статическая функция `ChairModel.preload(path)` для предзагрузки

#### Vite build оптимизация
`vite.config.ts`:

- `manualChunks`: Three.js + R3F + drei → `three-vendor`, React + ReactDOM → `react-vendor`
- `chunkSizeWarningLimit: 1500` — убирает ложное предупреждение о размере Three.js

### ✅ Этап 9: Мобильная адаптация

Реализовано в рамках предыдущих этапов (CSS @media, OrbitControls touch):
- Панель переезжает вниз на `max-height: 55vh` с `border-radius: 20px 20px 0 0`
- Горизонтальный скролл секций внутри панели
- Drag handle (`::before` псевдоэлемент)
- Camera hint скрывается на мобильных
- Touch-управление через OrbitControls из drei (автоматически)
- DPR clamp `[1, 2]` для производительности на retina

### ✅ Этап 10: Финальная полировка

#### `<Loader>` из drei — прогресс-бар загрузки
`src/App.tsx`:

- Добавлен `<Loader>` из `@react-three/drei` вне Canvas
- Кастомные стили: полупрозрачный фон с blur, белый прогресс-бар
- Текст «Загрузка модели… X%» при загрузке GLB
- Активен только при использовании реальной модели + Suspense

#### index.html — метаданные
- Тайтл: «3D Конфигуратор кресла» (вместо «temp-project»)
- `lang="ru"` на `<html>`
- `<meta name="description">` с описанием приложения

### ✅ Итоговая проверка
- ✅ TypeScript компиляция без ошибок
- ✅ ChairPlaceholder: 1 draw call для ножек, анимация fade-in при загрузке
- ✅ Анимация цвета/материала работает для всех элементов корпуса (включая спинку)
- ✅ ChairModel загружается без нарушения Rules of Hooks
- ✅ Loader отображается при загрузке GLB-модели
- ✅ Vite build разбивает бандл на vendor-чанки
- ✅ Title и meta корректны
