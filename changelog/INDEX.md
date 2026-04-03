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

### 📋 Следующий этап
**Этап 4: 3D-модель кресла и PBR-материалы** — поиск и интеграция реальной .glb модели кресла, настройка PBR-материалов с текстурами.

Файлы:
- `src/components/scene/ChairModel.tsx` — замена ChairPlaceholder
- `src/assets/models/chair.glb` — 3D-модель
- `src/assets/textures/` — PBR-текстуры (если нужны)
