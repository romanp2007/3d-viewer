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

### 📋 Следующий этап
**Этап 3: 3D-сцена (базовая)** — создание Canvas с камерой, освещением, OrbitControls и базовой средой.

Файлы:
- `src/components/scene/SceneCanvas.tsx`
- `src/components/scene/Lighting.tsx`
- `src/components/scene/Floor.tsx`
