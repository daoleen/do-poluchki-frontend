# 🎯 Экран «Охотник за ценами» (DP-12)

Документация описывает реализацию компонента экрана «Охотник за ценами» (`CollectorHunterComponent` в `src/app/component/collector/collector-hunter/`), добавленного в рамках тикета DP-12.

---

## 🏗 Архитектура и структура компонента

1. **Компонент (`src/app/component/collector/collector-hunter/`)**:
   - **`CollectorHunterComponent`**: Работает в режиме `ChangeDetectionStrategy.OnPush`, `standalone: false`.
   - **Маршрут**: Добавлен роут `/collector/hunter` в `src/app/app-routing-module.ts`, связывающий путь с `CollectorHunterComponent`.
   - **Логика и данные**: Статическая верстка без сложной логики; мок-данные (methods, history) загружены в поля класса компонента (`methods` и `history`) и встроены в шаблон.
   - **Модуль**: Объявлен в `CollectorModule` (`src/app/component/collector/collector-module.ts`).

2. **Структура и секции шаблона (`collector-hunter.component.html`)**:
   - **Шапка экрана**: Заголовок и логотип (из `public/assets/images/collector/logo.svg`).
   - **Карточка уровня «Цена-мастер»**: Отображает текущий уровень и прогресс (`327/500`).
   - **Карточка «Совет дня»**: С иконкой-вопросом (из `public/assets/images/collector/tip-icon.svg`).
   - **Секция «Как загрузить цену?»**: С тремя способами (фото ценника, скан штрихкода, QR-код чека), с наградами (+5, +3, +10).
   - **Секция «Твои подвиги сегодня»**: С тремя записями истории, каждая с наградой, иконками (из `public/assets/images/collector/history-*`).

---

## 🎨 Дизайн-токены и палитра (Figma)

Используются переменные из `src/styles/_variables.scss`:
- **Шрифт**: `Manrope`, без засечек.
- **Основные токены**:
  - `$bg-warm`: `#FFF9F2` (фоновый цвет)
  - `$main-dark`: `#32271F` (основной цвет текста)
  - `$text-muted`: `#8A7B70` (второстепенный текст)
  - `$banner-orange`: `#FFB473` (акцентные кнопки и плашки)
  - БЭМ-классы: `.collector-hunter__...`

---

## 📁 Статические ресурсы (`public/assets/images/collector/`)

Все графические элементы подключены как отдельные файлы:
- `coin.svg` — монета для наград
- `history-bread.svg`, `history-check.svg`, `history-milk.svg` — иконки истории
- `level-medal.svg` — медаль уровня
- `logo.svg` — логотип экрана
- `method-photo.svg`, `method-qr.svg`, `method-scan.svg` — иконки методов загрузки цены
- `tip-icon.svg` — иконка совета дня

---

## 🚏 Маршрутизация

- Добавлен роут `/collector/hunter` в `src/app/app-routing-module.ts`, связывающий путь с `CollectorHunterComponent`.
- Роут **не защищен** `UserGuard` (доступен без обязательной авторизации).
- `CollectorHunterComponent` объявлен в `CollectorModule` (`src/app/component/collector/collector-module.ts`).

---

## 🧪 Скооп и тестирование

- **Скоуп**: Исключительно статическая верстка экрана «Охотник за ценами» по дизайн-макетам. Логика загрузки цен, API-сервисы и динамическое состояние будут реализованы в последующих тикетах.
- **Тестирование**: Unit- и E2E-тесты для экрана «Охотник за ценами» выполняются в рамках общих задач тестирования.