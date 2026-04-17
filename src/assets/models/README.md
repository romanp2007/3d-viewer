# 📦 Как добавить 3D-модель кресла

Эта папка предназначена для хранения 3D-моделей кресла в формате `.glb` или `.gltf`.

## 🚀 Быстрый старт

### 1. Скачайте модель кресла

**Рекомендуемые источники бесплатных моделей:**

- [Sketchfab](https://sketchfab.com/search?q=chair&type=models&features=downloadable&sort_by=-likeCount) — фильтр "Downloadable", формат GLB
- [Poly Haven](https://polyhaven.com/) — CC0 модели высокого качества
- [CGTrader Free](https://www.cgtrader.com/free-3d-models/furniture/chair) — бесплатные модели мебели
- [glTF Sample Models](https://github.com/KhronosGroup/glTF-Sample-Assets) — тестовые модели

**Требования к модели:**
- Формат: `.glb` или `.gltf`
- Размер: желательно < 5 МБ для быстрой загрузки
- Полигоны: 5,000 - 50,000 (оптимально для веб-рендеринга)
- Лицензия: CC0, CC-BY или коммерчески-совместимая

### 2. Поместите файл в эту папку

```
src/assets/models/
  └── chair.glb  ← ваш файл
```

### 3. Обновите путь в компоненте

Откройте `src/App.tsx` и замените `ChairPlaceholder` на `ChairModel`:

```tsx
import { ChairModel } from './components/scene/ChairModel';

// Замените:
<ChairPlaceholder />

// На:
<ChairModel modelPath="/src/assets/models/chair.glb" />
```

### 4. Запустите проект

```bash
npm run dev
```

Модель должна загрузиться и отобразиться в 3D-сцене! 🎉

---

## 🎨 Настройка материалов

Компонент `ChairModel` автоматически применяет материалы из конфигуратора на основе **имён mesh'ей** в вашей модели.

### Как называть mesh'и в модели:

Если вы редактируете модель в Blender или другом 3D-редакторе, назовите части модели так:

**Для сиденья/спинки/обивки:**
- `seat` — сиденье
- `back` — спинка
- `cushion` — подушка
- `armrest_left`, `armrest_right` — подлокотники

**Для каркаса/ножек:**
- `leg_1`, `leg_2`, `leg_3`, `leg_4` — ножки
- `frame` — каркас
- `base` — основание

Компонент автоматически определит тип части по названию и применит соответствующий цвет и материал из конфигуратора.

### Если названия не совпадают

Если ваша модель имеет другие названия mesh'ей, отредактируйте логику в `src/components/scene/ChairModel.tsx`:

```tsx
// Найдите блок с проверкой имён:
if (
  meshName.includes('seat') ||
  meshName.includes('back') ||
  // Добавьте сюда свои варианты:
  meshName.includes('ваше_название')
) {
  // ...
}
```

---

## 🔧 Оптимизация модели

Если модель тормозит или долго загружается:

### 1. Уменьшите количество полигонов

В Blender: `Modifiers → Decimate`

### 2. Сожмите текстуры

- Используйте `.webp` вместо `.png`
- Максимальное разрешение: 2048×2048

### 3. Объедините mesh'и

В Blender: выделите все части → `Ctrl+J`

### 4. Экспортируйте с compression

При экспорте в GLB включите опцию "Compress" (если доступна).

---

## 📝 Примеры моделей для тестирования

Если у вас пока нет модели, можете использовать эти тестовые:

1. **Простой стул** (легковесный): https://github.com/KhronosGroup/glTF-Sample-Models/tree/master/2.0/Chair
2. **Office Chair** на Sketchfab: найдите по запросу "office chair glb downloadable"

---

## ❓ Проблемы и решения

### Модель не отображается

1. Проверьте путь к файлу (должен начинаться с `/src/assets/models/`)
2. Откройте консоль браузера (F12) — есть ли ошибки?
3. Убедитесь, что файл действительно в формате `.glb`

### Модель слишком большая/маленькая

Добавьте `scale` в ChairModel.tsx:

```tsx
<primitive object={gltf.scene} scale={0.5} /> // Уменьшить в 2 раза
```

### Модель перевёрнута/смещена

Добавьте `rotation` и `position`:

```tsx
<primitive
  object={gltf.scene}
  rotation={[0, Math.PI, 0]}  // Поворот на 180°
  position={[0, -0.5, 0]}      // Сдвиг вниз
/>
```

### Материалы не применяются

Убедитесь, что mesh'и в модели используют `MeshStandardMaterial` (не `MeshBasicMaterial`). Если нет, конвертируйте в Blender при экспорте.

---

## 📚 Дополнительные ресурсы

- [glTF Tutorial](https://github.khronos.org/glTF-Tutorials/gltfTutorial/)
- [React Three Fiber Docs](https://docs.pmnd.rs/react-three-fiber/)
- [Three.js GLTF Loader](https://threejs.org/docs/#examples/en/loaders/GLTFLoader)

---

**Нужна помощь?** Проверьте логи в консоли браузера или откройте Issue в репозитории проекта.
