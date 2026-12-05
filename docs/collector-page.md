# 🎯 Экран «Охотник за ценами» (DP-12)

Документация описывает реализацию компонента экрана «Охотник за ценами» (`CollectorHunterComponent` в `src/app/component/collector/collector-hunter/`), добавленного в рамках тикета DP-12.

---

## 🏗 Архитектура и структура компонента

1. **Компонент (`src/app/component/collector/collector-hunter/`)**:
   - **`CollectorHunterComponent`**: Работает в режиме `ChangeDetectionStrategy.OnPush`, `standalone: false`, реализует `OnInit`.
   - **Маршрут**: Добавлен лениво загружаемый роут `/collector` через `CollectorModule` в `src/app/app-routing-module.ts`, защищенный `UserGuard`.
   - **Модели и домены**: Добавлены классы `PriceCollectMethod`, `PriceCollectorReward`, `RewardLevel`, `UserRewardLevel`, а также энум `PriceCollectMethodType`.
   - **Сервисы**: Добавлен `RewardService` для получения уровня пользователя, списка методов и постраничной истории подвигов (`getRecentRewards`).
   - **Пагинация и скролл**: Интегрирован `InfiniteScrollDirective` и `MatProgressSpinner` с постраничной подгрузкой истории подвигов через слайсы (`Slice<PriceCollectorReward>`).
   - **Пайпы**: Используется `TimeAgoPipe` для форматирования даты в истории.
   - **Модуль**: Объявлен в `CollectorModule` (`src/app/component/collector/collector-module.ts`), импортирует `AppModule` для доступа к общим пайпам и директивам.

2. **Структура и секции шаблона (`collector-hunter.component.html`)**:
   - **Шапка экрана**: Заголовок и логотип.
   - **Карточка уровня**: Динамически отображает уровень пользователя (`userLevel.level.name`), медаль, прогресс-бар и очки до следующего уровня.
   - **Карточка «Совет дня»**: Совет для коллекционеров цен.
   - **Секция «Как загрузить цену?»**: Динамический список способов загрузки (`collectMethods`) с наградами.
   - **Секция «Твои подвиги сегодня»**: Динамический список истории с постраничной подгрузкой (`InfiniteScrollDirective`).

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

- Добавлен роут `/collector` (`loadChildren: () => CollectorModule`) в `src/app/app-routing-module.ts`.
- Роут защищен `UserGuard`.
- `CollectorHunterComponent` объявлен в `CollectorModule` (`src/app/component/collector/collector-module.ts`).

---

## 🧪 Скооп и тестирование

- **Скоуп**: Реализация бизнес-логики, доменных моделей, сервиса `RewardService`, динамической подгрузки методов, уровня пользователя и истории подвигов с бесконечным скроллом для экрана «Охотник за ценами».
- **Тестирование**: Unit-тест для `CollectorHunterComponent` (`collector-hunter.component.spec.ts`) и `RewardService` (`reward.service.spec.ts`). Тест компонента замокан с учётом `provideHttpClient`, `Keycloak` и необходимых пайпов/директив.
