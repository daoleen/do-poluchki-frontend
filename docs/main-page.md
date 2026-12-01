# 📱 Главная страница и верстка (DP-6)

Документация описывает реализацию основного скелета приложения (`App`) и экрана главной страницы (`MainComponent`), добавленных в коммите `14583b10f581b41d8c9b072cc3c2eb5228b86e8c` (DP-6).

---

## 🏗 Архитектура и структура

1. **Скелет приложения (`src/app/app.html`, `src/app/app.scss`)**:
   - Содержит основной контейнер `router-outlet` и нижнюю панель навигации (`bottom-nav`) для быстрого переключения между разделами: Главная (`/main`), Маркеты (`/marketplaces`), Корзина (`/cart`), Профиль (`/profile`).

2. **Главный компонент (`src/app/component/main/`)**:
   - **`MainComponent`**: Компонент экрана "Главная". Работает в режиме `ChangeDetectionStrategy.OnPush`.
   - Загружает данные текущего пользователя (`UserService`), сводку экономии (`SavingsService`), информацию о корзине (`ShoppingCartService`) и динамику падения цен (`MarketService`).

---

## 🎨 Дизайн-токены и палитра (Figma)

В файле `src/styles/_variables.scss` заданы основные цветовые переменные и шрифты на базе дизайн-макетов:
- **Шрифт**: `Manrope`, `Inter`, без засечек.
- **Цвета**:
  - `$bg-warm`: `#FFF9F2` (фоновый цвет приложения)
  - `$main-dark`: `#32271F` (основной цвет текста)
  - `$text-muted`: `#8A7B70` (второстепенный текст)
  - `$accent`: `#FF7A3D` (оранжевый акцент)
  - `$accent-strong`: `#E85A1F` (активный элемент навигации)

---

## 🛠 Новые пайпы (Pipes)

1. **`MonthPipe` (`src/app/pipe/month.pipe.ts`)**:
   - Склонение названий месяцев по падежам русского языка (`nominative`, `genitive`, `dative`, `accusative`, `instrumental`, `prepositional`). Пример: `savingsSummary.month | month:'prepositional'` -> `в июне`.
2. **`SignedPercentPipe` (`src/app/pipe/signed.percent.pipe.ts`)**:
   - Форматирование процентов с принудительным знаком (`+` или `-`). Пример: `+24%`.
3. **`TimeAgoPipe` (`src/app/pipe/time.ago.pipe.ts`)**:
   - Относительное время («только что», «5 минут назад», «2 часа назад») с автоматическим таймером обновления.

## 🧪 Тестирование

- **Unit-тесты** (`main.component.spec.ts`): тестируются с подменой провайдеров `UserService`, `SavingsService`, `ShoppingCartService`, `MarketService` и подключением пайпов. Удаляемые проверки футера/нижней навигации перенесены в E2E (bottom-nav рендерится в `App`, а не в `MainComponent`).
- **E2E (`e2e/main.spec.ts`)**: так как `/main` защищён `UserGuard` (редирект на Keycloak), без логина проверяются:
  - редирект неаутентифицированного пользователя на страницу входа;
  - скелет приложения и нижняя навигация `.bottom-nav` (на публичной странице `/`).
  - Проверки контента главной страницы (greeting, savings, price drops) требуют E2E-пользователя с учётными данными.
