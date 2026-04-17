# План: 3D Конфигуратор мебели (кресло)

## Контекст
Нужно создать с нуля интерактивный 3D-конфигуратор кресла/стула. Пользователь выбирает цвет, материал и компоненты — результат отображается в реальном времени на 3D-сцене. Проект демонстрирует навыки: взаимодействие UI и 3D, оптимизация, адаптивная верстка, PBR-материалы.

**Стек:** React + TypeScript + Three.js (React Three Fiber) + Zustand + Vite

---

## Этап 1. Инициализация проекта

**Файлы:** корень проекта

1. Инициализировать Vite-проект с шаблоном `react-ts`
2. Установить зависимости:
   - `three`, `@react-three/fiber`, `@react-three/drei` — 3D-рендеринг
   - `zustand` — управление состоянием
   - `@react-three/postprocessing` — постобработка (опционально)
3. Настроить структуру папок:
   ```
   src/
     components/
       ui/          — React UI-панели
       scene/       — 3D-компоненты (Canvas, модели, освещение)
     store/         — Zustand-стор
     assets/
       models/      — .glb файлы
       textures/    — текстуры PBR (roughness, normal, ao)
     types/         — TypeScript-типы
     App.tsx
     main.tsx
   public/
   ```

---

## Этап 2. Zustand-стор (состояние конфигуратора)

**Файл:** `src/store/useConfigStore.ts`

Хранить:
- `seatColor: string` — цвет сиденья
- `seatMaterial: 'leather' | 'fabric' | 'velvet'` — материал сиденья
- `legStyle: 'wooden' | 'metal' | 'chrome'` — тип ножек
- `legColor: string` — цвет ножек
- `armrests: boolean` — наличие подлокотников
- `backStyle: 'high' | 'low'` — высота спинки

Экшены: `setSeatColor`, `setSeatMaterial`, `setLegStyle`, `setLegColor`, `toggleArmrests`, `setBackStyle`, `resetConfig`

---

## Этап 3. 3D-сцена (базовая)

**Файлы:**
- `src/components/scene/SceneCanvas.tsx` — обёртка `<Canvas>` с камерой, освещением
- `src/components/scene/ChairModel.tsx` — загрузка и отображение модели кресла
- `src/components/scene/Lighting.tsx` — HDR-освещение, Environment
- `src/components/scene/Floor.tsx` — плоскость с тенью (ContactShadows)

Ключевые моменты:
- Использовать `<OrbitControls>` из drei для вращения камеры (touch-совместимо)
- Environment map из drei (`<Environment preset="apartment" />`) для реалистичных отражений
- `<ContactShadows>` для мягких теней на полу
- Камера: perspective, fov ~45, позиция с лёгким наклоном сверху

---

## Этап 4. 3D-модель кресла и PBR-материалы

**Файл:** `src/components/scene/ChairModel.tsx`

1. Скачать бесплатную модель кресла в формате .glb (из Sketchfab CC0 или Poly Haven)
   - Модель должна иметь отдельные mesh-группы: сиденье, спинка, ножки, подлокотники
   - Если модель цельная — разделить в Blender на named mesh parts
2. Загружать через `useGLTF` из drei (с preload)
3. Применять материалы из стора:
   - `MeshStandardMaterial` с PBR-параметрами (roughness, metalness, normalMap)
   - Для leather: roughness ~0.4, metalness ~0.0
   - Для fabric: roughness ~0.8, metalness ~0.0, с normal map для текстуры ткани
   - Для metal legs: roughness ~0.2, metalness ~0.9
   - Для wooden legs: roughness ~0.6, metalness ~0.0, с wood texture
4. Реактивное обновление: `useConfigStore` → материалы пересчитываются при изменении стора

---

## Этап 5. UI-панель конфигуратора

**Файлы:**
- `src/components/ui/ConfigPanel.tsx` — главная панель (sidebar)
- `src/components/ui/ColorPicker.tsx` — палитра цветов
- `src/components/ui/MaterialSelector.tsx` — выбор материала (карточки с превью)
- `src/components/ui/LegStyleSelector.tsx` — выбор ножек
- `src/components/ui/ToggleOption.tsx` — переключатели (подлокотники, высота спинки)

Дизайн:
- Панель слева (desktop) / снизу (mobile) поверх canvas
- Полупрозрачный фон (`backdrop-filter: blur`)
- Секции: «Сиденье», «Ножки», «Опции»
- CSS Modules или Tailwind (предпочтительнее CSS Modules для минимализма зависимостей)

---

## Этап 6. Синхронизация UI ↔ 3D

Zustand — единственный источник правды:
- UI-компоненты вызывают экшены стора
- 3D-компоненты подписываются на стор через `useConfigStore`
- Анимация переходов: `useSpring` из `@react-spring/three` для плавного изменения цвета (опционально)

---

## Этап 7. Скриншот / экспорт результата

**Файл:** `src/components/ui/ExportButton.tsx`

- Использовать `gl.domElement.toDataURL('image/png')` через ref на Canvas
- Кнопка «Сохранить скриншот» → скачивает PNG
- Опционально: кнопка «Поделиться конфигурацией» → генерирует URL с параметрами стора в query string

---

## Этап 8. Оптимизация

- **LOD:** `<Detailed>` из drei — разные уровни детализации модели на расстоянии
- **Lazy-загрузка моделей:** `React.Suspense` + `useGLTF.preload`
- **Текстуры:** compressed (KTX2/Basis через `<KTX2Loader>` или просто оптимизированные .webp)
- **Performance monitor:** `<Perf>` из `r3f-perf` (только в dev)
- **Instancing:** если есть повторяющиеся элементы (ножки) — `<Instances>`

---

## Этап 9. Мобильная адаптация

- Responsive layout: CSS `@media` — панель переезжает вниз на мобильных
- Touch-управление: OrbitControls из drei автоматически поддерживает touch
- `devicePixelRatio` clamp: `Math.min(window.devicePixelRatio, 2)` для производительности
- Размер шрифтов и кнопок: минимум 44px touch targets

---

## Этап 10. Финальная полировка

- `<Loader>` из drei — прогресс-бар загрузки модели
- Анимация появления модели (fade-in через opacity)
- Favicon и title
- README.md с описанием проекта и инструкцией по запуску

---

## Верификация

1. `npm run dev` — проект запускается без ошибок
2. В браузере: модель кресла рендерится, вращается мышью/тачем
3. Смена цвета/материала в UI мгновенно отражается на 3D-модели
4. Скриншот скачивается как PNG
5. На мобильном viewport: UI-панель внизу, touch-управление работает
6. Lighthouse performance score > 80
7. `npm run build` — сборка проходит без ошибок
